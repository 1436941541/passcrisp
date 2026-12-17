"use client";

import { useState } from "react";
import { trackPvuvEvent } from "@/components/shell/UxProbe";

type CalcTab = "commission" | "proration" | "caprate" | "tax";

const MONTH_DAYS_365 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function fmtUsd(n: number) {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function MathScratchpadCalculators() {
  const [tab, setTab] = useState<CalcTab>("proration");

  // Tab 1: Commission & Net-to-Seller
  const [salePrice, setSalePrice] = useState(400000);
  const [commRate, setCommRate] = useState(6);
  const [brokerSplit, setBrokerSplit] = useState(50);
  const [agentSplit, setAgentSplit] = useState(70);
  const [targetNet, setTargetNet] = useState(282000);

  // Tab 2: Proration (360 vs 365 + Closing Day Owner)
  const [annualTax, setAnnualTax] = useState(3600);
  const [closeMonth, setCloseMonth] = useState(4); // 1-12
  const [closeDay, setCloseDay] = useState(15);
  const [yearBasis, setYearBasis] = useState<360 | 365>(360);
  const [closingOwner, setClosingOwner] = useState<"seller" | "buyer">("seller");
  const [taxStatus, setTaxStatus] = useState<"arrears" | "prepaid">("arrears");

  // Tab 3: Cap Rate & GRM
  const [grossIncome, setGrossIncome] = useState(114000);
  const [opExpenses, setOpExpenses] = useState(34000);
  const [capRate, setCapRate] = useState(8);
  const [monthlyRent, setMonthlyRent] = useState(2100);
  const [compPrice, setCompPrice] = useState(315000);

  // Tab 4: Property Tax & Mills
  const [marketVal, setMarketVal] = useState(400000);
  const [assessPct, setAssessPct] = useState(80);
  const [exemption, setExemption] = useState(25000);
  const [mills, setMills] = useState(22);

  const switchTab = (next: CalcTab) => {
    setTab(next);
    trackPvuvEvent("tool_input", { tool: "real-estate-math-scratchpad", tab: next });
  };

  // Calculations
  const totalComm = salePrice * (commRate / 100);
  const brokerageAmt = totalComm * (brokerSplit / 100);
  const agentAmt = brokerageAmt * (agentSplit / 100);
  const safeDivisor = Math.max(0.01, 1 - commRate / 100);
  const minPriceForNet = targetNet / safeDivisor;

  // Proration math
  const maxDayInMonth = yearBasis === 360 ? 30 : MONTH_DAYS_365[closeMonth - 1];
  const clampedDay = Math.min(Math.max(1, closeDay), maxDayInMonth);
  let daysBeforeClosing = 0;
  for (let m = 0; m < closeMonth - 1; m++) {
    daysBeforeClosing += yearBasis === 360 ? 30 : MONTH_DAYS_365[m];
  }
  const sellerDays =
    closingOwner === "seller" ? daysBeforeClosing + clampedDay : daysBeforeClosing + clampedDay - 1;
  const buyerDays = yearBasis - sellerDays;
  const dailyRate = annualTax / yearBasis;
  const prorationAmount = taxStatus === "arrears" ? dailyRate * sellerDays : dailyRate * buyerDays;

  // Cap rate & GRM math
  const noi = Math.max(0, grossIncome - opExpenses);
  const capValue = capRate > 0 ? noi / (capRate / 100) : 0;
  const grm = monthlyRent > 0 ? compPrice / monthlyRent : 0;

  // Tax & Mills math
  const assessedVal = marketVal * (assessPct / 100);
  const taxableVal = Math.max(0, assessedVal - exemption);
  const annualMillTax = (taxableVal / 1000) * mills;

  const inputCls =
    "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm font-semibold text-fg focus:border-[#1D4ED8] focus:outline-none";

  return (
    <section className="ex-card overflow-hidden">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
        <p className="text-xs font-extrabold tracking-widest text-[#1D4ED8] uppercase">
          INTERACTIVE SCRATCH-PAPER SANDBOX
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-fg">
          Step-by-Step Real Estate Math Calculators
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Test 360- vs. 365-day prorations, closing-day ownership, reverse net-to-seller, cap rates, and millage taxes with every arithmetic line shown.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              ["proration", "Proration (360 vs. 365)"],
              ["commission", "Commission & Net-to-Seller"],
              ["caprate", "Cap Rate & GRM"],
              ["tax", "Property Tax & Mills"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => switchTab(id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                tab === id
                  ? "bg-[#0F172A] text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:border-slate-500"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {tab === "proration" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-bold text-slate-700">
                  Annual Tax Bill ($)
                  <input
                    type="number"
                    min={0}
                    value={annualTax}
                    onChange={(e) => setAnnualTax(Number(e.target.value) || 0)}
                    className={inputCls}
                  />
                </label>
                <label className="block text-xs font-bold text-slate-700">
                  Closing Month
                  <select
                    value={closeMonth}
                    onChange={(e) => setCloseMonth(Number(e.target.value))}
                    className={inputCls}
                  >
                    {MONTH_NAMES.map((name, i) => (
                      <option key={name} value={i + 1}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-bold text-slate-700">
                  Closing Day (1–{maxDayInMonth})
                  <input
                    type="number"
                    min={1}
                    max={maxDayInMonth}
                    value={clampedDay}
                    onChange={(e) => setCloseDay(Number(e.target.value) || 1)}
                    className={inputCls}
                  />
                </label>
                <div>
                  <span className="block text-xs font-bold text-slate-700">Calendar Basis</span>
                  <div className="mt-1 grid grid-cols-2 gap-1.5">
                    {([360, 365] as const).map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setYearBasis(yr)}
                        className={`rounded-lg border py-2 font-mono text-xs font-bold cursor-pointer ${
                          yearBasis === yr
                            ? "border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]"
                            : "border-slate-300 bg-white text-slate-600"
                        }`}
                      >
                        {yr}-Day
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="block text-xs font-bold text-slate-700">Who Owns Closing Day?</span>
                  <div className="mt-1 grid grid-cols-2 gap-1.5">
                    {(["seller", "buyer"] as const).map((who) => (
                      <button
                        key={who}
                        type="button"
                        onClick={() => setClosingOwner(who)}
                        className={`rounded-lg border py-2 text-xs font-bold capitalize cursor-pointer ${
                          closingOwner === who
                            ? "border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]"
                            : "border-slate-300 bg-white text-slate-600"
                        }`}
                      >
                        {who}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-700">Tax Payment Status</span>
                  <div className="mt-1 grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ["arrears", "Unpaid (Arrears)"],
                        ["prepaid", "Prepaid"],
                      ] as const
                    ).map(([st, lbl]) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setTaxStatus(st)}
                        className={`rounded-lg border py-2 text-xs font-bold cursor-pointer ${
                          taxStatus === st
                            ? "border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]"
                            : "border-slate-300 bg-white text-slate-600"
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-sm">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Scratch-Paper Steps ({yearBasis}-Day · {closingOwner === "seller" ? "Seller" : "Buyer"} Owns Closing Day)
              </p>
              <p className="font-mono text-xs text-slate-700">
                1. Daily rate = {fmtUsd(annualTax)} ÷ {yearBasis} = <strong>{fmtUsd(dailyRate)}/day</strong>
              </p>
              <p className="font-mono text-xs text-slate-700">
                2. Seller days = <strong>{sellerDays}</strong> · Buyer days = <strong>{buyerDays}</strong>
              </p>
              <p className="font-mono text-xs text-slate-700">
                3. {taxStatus === "arrears" ? `Seller owes ${sellerDays} unpaid days` : `Buyer reimburses ${buyerDays} prepaid days`} ={" "}
                {taxStatus === "arrears" ? sellerDays : buyerDays} × {fmtUsd(dailyRate)}
              </p>
              <div className="mt-3 rounded-lg bg-[#0F172A] p-3.5 text-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  {taxStatus === "arrears"
                    ? "Debit Seller / Credit Buyer"
                    : "Credit Seller / Debit Buyer"}
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold">{fmtUsd(prorationAmount)}</p>
              </div>
            </div>
          </div>
        )}

        {tab === "commission" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-bold text-slate-700">
                  Sale Price ($)
                  <input
                    type="number"
                    min={0}
                    value={salePrice}
                    onChange={(e) => setSalePrice(Number(e.target.value) || 0)}
                    className={inputCls}
                  />
                </label>
                <label className="block text-xs font-bold text-slate-700">
                  Total Commission (%)
                  <input
                    type="number"
                    step="0.5"
                    min={0}
                    max={50}
                    value={commRate}
                    onChange={(e) => setCommRate(Number(e.target.value) || 0)}
                    className={inputCls}
                  />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-bold text-slate-700">
                  Brokerage Co-Broke Split (%)
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={brokerSplit}
                    onChange={(e) => setBrokerSplit(Number(e.target.value) || 0)}
                    className={inputCls}
                  />
                </label>
                <label className="block text-xs font-bold text-slate-700">
                  Agent Share of Brokerage (%)
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={agentSplit}
                    onChange={(e) => setAgentSplit(Number(e.target.value) || 0)}
                    className={inputCls}
                  />
                </label>
              </div>
              <label className="block text-xs font-bold text-slate-700">
                Reverse Check — Seller Target Net ($)
                <input
                  type="number"
                  min={0}
                  value={targetNet}
                  onChange={(e) => setTargetNet(Number(e.target.value) || 0)}
                  className={inputCls}
                />
              </label>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-sm">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Commission Split &amp; Reverse Net-to-Gross Steps
              </p>
              <p className="font-mono text-xs text-slate-700">
                1. Total Commission = {fmtUsd(salePrice)} × {commRate}% = <strong>{fmtUsd(totalComm)}</strong>
              </p>
              <p className="font-mono text-xs text-slate-700">
                2. Brokerage Share ({brokerSplit}%) = <strong>{fmtUsd(brokerageAmt)}</strong>
              </p>
              <p className="font-mono text-xs text-slate-700">
                3. Agent Payout ({agentSplit}%) = <strong>{fmtUsd(agentAmt)}</strong>
              </p>
              <div className="mt-3 rounded-lg bg-[#0F172A] p-3.5 text-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  Min Sale Price to Net {fmtUsd(targetNet)} at {commRate}% Comm
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold">{fmtUsd(minPriceForNet)}</p>
                <p className="mt-1 font-mono text-[11px] text-slate-300">
                  Formula: {fmtUsd(targetNet)} ÷ (1 − {(commRate / 100).toFixed(3)}) = {fmtUsd(minPriceForNet)}
                </p>
              </div>
            </div>
          </div>
        )}

        {tab === "caprate" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-bold text-slate-700">
                  Annual Effective Gross Income ($)
                  <input
                    type="number"
                    min={0}
                    value={grossIncome}
                    onChange={(e) => setGrossIncome(Number(e.target.value) || 0)}
                    className={inputCls}
                  />
                </label>
                <label className="block text-xs font-bold text-slate-700">
                  Operating Expenses (No Debt Service) ($)
                  <input
                    type="number"
                    min={0}
                    value={opExpenses}
                    onChange={(e) => setOpExpenses(Number(e.target.value) || 0)}
                    className={inputCls}
                  />
                </label>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <label className="block text-xs font-bold text-slate-700">
                  Cap Rate (%)
                  <input
                    type="number"
                    step="0.25"
                    min={0.1}
                    value={capRate}
                    onChange={(e) => setCapRate(Number(e.target.value) || 0)}
                    className={inputCls}
                  />
                </label>
                <label className="block text-xs font-bold text-slate-700">
                  Comp Sale Price ($)
                  <input
                    type="number"
                    min={0}
                    value={compPrice}
                    onChange={(e) => setCompPrice(Number(e.target.value) || 0)}
                    className={inputCls}
                  />
                </label>
                <label className="block text-xs font-bold text-slate-700">
                  Monthly Rent ($)
                  <input
                    type="number"
                    min={1}
                    value={monthlyRent}
                    onChange={(e) => setMonthlyRent(Number(e.target.value) || 0)}
                    className={inputCls}
                  />
                </label>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-sm">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                IRV Cap Rate &amp; Monthly GRM Steps
              </p>
              <p className="font-mono text-xs text-slate-700">
                1. NOI = {fmtUsd(grossIncome)} − {fmtUsd(opExpenses)} = <strong>{fmtUsd(noi)}</strong>
              </p>
              <p className="font-mono text-xs text-slate-700">
                2. Indicated Value = {fmtUsd(noi)} ÷ {(capRate / 100).toFixed(4)} ={" "}
                <strong>{fmtUsd(capValue)}</strong>
              </p>
              <p className="font-mono text-xs text-slate-700">
                3. Monthly GRM = {fmtUsd(compPrice)} ÷ {fmtUsd(monthlyRent)} ={" "}
                <strong>{grm.toFixed(2)}</strong>
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 rounded-lg bg-[#0F172A] p-3.5 text-white">
                <div>
                  <p className="text-[11px] font-bold uppercase text-amber-300">Cap Rate Value</p>
                  <p className="mt-1 font-mono text-xl font-extrabold">{fmtUsd(capValue)}</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-emerald-300">Monthly GRM</p>
                  <p className="mt-1 font-mono text-xl font-extrabold">{grm.toFixed(1)}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "tax" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-bold text-slate-700">
                Market Value ($)
                <input
                  type="number"
                  min={0}
                  value={marketVal}
                  onChange={(e) => setMarketVal(Number(e.target.value) || 0)}
                  className={inputCls}
                />
              </label>
              <label className="block text-xs font-bold text-slate-700">
                Assessment Ratio (%)
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={assessPct}
                  onChange={(e) => setAssessPct(Number(e.target.value) || 0)}
                  className={inputCls}
                />
              </label>
              <label className="block text-xs font-bold text-slate-700">
                Homestead Exemption ($)
                <input
                  type="number"
                  min={0}
                  value={exemption}
                  onChange={(e) => setExemption(Number(e.target.value) || 0)}
                  className={inputCls}
                />
              </label>
              <label className="block text-xs font-bold text-slate-700">
                Millage Rate (Mills)
                <input
                  type="number"
                  step="0.5"
                  min={0}
                  value={mills}
                  onChange={(e) => setMills(Number(e.target.value) || 0)}
                  className={inputCls}
                />
              </label>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-sm">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Ad Valorem Property Tax Steps
              </p>
              <p className="font-mono text-xs text-slate-700">
                1. Assessed Value = {fmtUsd(marketVal)} × {assessPct}% = <strong>{fmtUsd(assessedVal)}</strong>
              </p>
              <p className="font-mono text-xs text-slate-700">
                2. Taxable Value = {fmtUsd(assessedVal)} − {fmtUsd(exemption)} = <strong>{fmtUsd(taxableVal)}</strong>
              </p>
              <p className="font-mono text-xs text-slate-700">
                3. Rate = {mills} mills × $0.001 = <strong>{(mills * 0.001).toFixed(4)}</strong> (${mills}/$1,000)
              </p>
              <div className="mt-3 rounded-lg bg-[#0F172A] p-3.5 text-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  Annual Property Tax (Monthly: {fmtUsd(annualMillTax / 12)})
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold">{fmtUsd(annualMillTax)}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
