"use client";

import { useState } from "react";
import { Calculator, Delete, Trash2, X } from "lucide-react";

interface TapeEntry {
  expr: string;
  result: string;
}

function formatCalcNumber(num: number): string {
  if (!Number.isFinite(num)) return "Error";
  const rounded = Math.round(num * 1_000_000) / 1_000_000;
  return String(rounded);
}

export default function BasicExamCalculator({
  onClose,
}: {
  onClose: () => void;
}) {
  const [display, setDisplay] = useState("0");
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [tape, setTape] = useState<TapeEntry[]>([]);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit === "." ? "0." : digit);
      setWaitingForOperand(false);
    } else {
      if (digit === "." && display.includes(".")) return;
      setDisplay(display === "0" && digit !== "." ? digit : display + digit);
    }
  };

  const clearAll = () => {
    setDisplay("0");
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const backspace = () => {
    if (waitingForOperand) return;
    setDisplay((d) => (d.length > 1 ? d.slice(0, -1) : "0"));
  };

  const compute = (left: number, right: number, op: string): number => {
    switch (op) {
      case "+":
        return left + right;
      case "−":
        return left - right;
      case "×":
        return left * right;
      case "÷":
        return right === 0 ? NaN : left / right;
      default:
        return right;
    }
  };

  const handleOperator = (nextOp: string) => {
    const inputVal = parseFloat(display);
    if (Number.isNaN(inputVal)) {
      clearAll();
      return;
    }

    if (prevValue === null) {
      setPrevValue(inputVal);
    } else if (operator && !waitingForOperand) {
      const res = compute(prevValue, inputVal, operator);
      const formatted = formatCalcNumber(res);
      setTape((t) => [
        { expr: `${formatCalcNumber(prevValue)} ${operator} ${formatCalcNumber(inputVal)}`, result: formatted },
        ...t.slice(0, 19),
      ]);
      setDisplay(formatted);
      setPrevValue(Number.isFinite(res) ? res : null);
    }
    setWaitingForOperand(true);
    setOperator(nextOp);
  };

  const handlePercent = () => {
    const val = parseFloat(display);
    if (Number.isNaN(val)) return;
    const pct = val / 100;
    const formatted = formatCalcNumber(pct);
    setTape((t) => [{ expr: `${formatCalcNumber(val)}%`, result: formatted }, ...t.slice(0, 19)]);
    setDisplay(formatted);
    setWaitingForOperand(false);
  };

  const handleEquals = () => {
    if (operator === null || prevValue === null) return;
    const inputVal = parseFloat(display);
    if (Number.isNaN(inputVal)) return;
    const res = compute(prevValue, inputVal, operator);
    const formatted = formatCalcNumber(res);
    setTape((t) => [
      { expr: `${formatCalcNumber(prevValue)} ${operator} ${formatCalcNumber(inputVal)}`, result: formatted },
      ...t.slice(0, 19),
    ]);
    setDisplay(formatted);
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const btnBase =
    "flex h-10 items-center justify-center rounded-lg font-mono text-sm font-bold transition cursor-pointer";

  return (
    <div className="rounded-xl border border-slate-300 bg-slate-900 p-4 text-white shadow-lg">
      <div className="mb-3 flex items-center justify-between border-b border-slate-700 pb-2.5">
        <div className="flex items-center gap-2">
          <Calculator size={15} className="text-amber-400" />
          <span className="text-xs font-extrabold tracking-wide uppercase">
            Basic 4-Function Calculator
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close calculator"
          className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
        >
          <X size={15} />
        </button>
      </div>

      {/* History Tape */}
      <div className="mb-2.5 rounded-lg bg-slate-950/80 p-2.5 border border-slate-800">
        <div className="mb-1 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
          <span>Study History Tape</span>
          {tape.length > 0 && (
            <button
              type="button"
              onClick={() => setTape([])}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white cursor-pointer"
            >
              <Trash2 size={11} /> Clear
            </button>
          )}
        </div>
        <div className="max-h-20 overflow-y-auto space-y-0.5 font-mono text-xs">
          {tape.length === 0 ? (
            <p className="text-slate-500">Calculations appear here to help catch typos.</p>
          ) : (
            tape.map((item, i) => (
              <div key={i} className="flex justify-between gap-2 text-slate-300">
                <span className="truncate">{item.expr} =</span>
                <span className="font-bold text-emerald-400">{item.result}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Display */}
      <div className="mb-3 rounded-lg bg-slate-800 px-3 py-2 text-right font-mono">
        <div className="h-4 text-[11px] text-slate-400">
          {prevValue !== null && operator ? `${formatCalcNumber(prevValue)} ${operator}` : ""}
        </div>
        <div className="truncate text-2xl font-bold text-white" data-testid="calc-display">
          {display}
        </div>
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-4 gap-1.5">
        <button
          type="button"
          onClick={clearAll}
          className={`${btnBase} bg-rose-600/80 hover:bg-rose-600 text-white`}
        >
          C
        </button>
        <button
          type="button"
          onClick={backspace}
          aria-label="Backspace"
          className={`${btnBase} bg-slate-700 hover:bg-slate-600 text-white`}
        >
          <Delete size={15} />
        </button>
        <button
          type="button"
          onClick={handlePercent}
          className={`${btnBase} bg-slate-700 hover:bg-slate-600 text-amber-300`}
        >
          %
        </button>
        <button
          type="button"
          onClick={() => handleOperator("÷")}
          className={`${btnBase} bg-blue-600 hover:bg-blue-500 text-white`}
        >
          ÷
        </button>

        {["7", "8", "9"].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => inputDigit(d)}
            className={`${btnBase} bg-slate-800 hover:bg-slate-700 text-white`}
          >
            {d}
          </button>
        ))}
        <button
          type="button"
          onClick={() => handleOperator("×")}
          className={`${btnBase} bg-blue-600 hover:bg-blue-500 text-white`}
        >
          ×
        </button>

        {["4", "5", "6"].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => inputDigit(d)}
            className={`${btnBase} bg-slate-800 hover:bg-slate-700 text-white`}
          >
            {d}
          </button>
        ))}
        <button
          type="button"
          onClick={() => handleOperator("−")}
          className={`${btnBase} bg-blue-600 hover:bg-blue-500 text-white`}
        >
          −
        </button>

        {["1", "2", "3"].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => inputDigit(d)}
            className={`${btnBase} bg-slate-800 hover:bg-slate-700 text-white`}
          >
            {d}
          </button>
        ))}
        <button
          type="button"
          onClick={() => handleOperator("+")}
          className={`${btnBase} bg-blue-600 hover:bg-blue-500 text-white`}
        >
          +
        </button>

        <button
          type="button"
          onClick={() => inputDigit("0")}
          className={`${btnBase} col-span-2 bg-slate-800 hover:bg-slate-700 text-white`}
        >
          0
        </button>
        <button
          type="button"
          onClick={() => inputDigit(".")}
          className={`${btnBase} bg-slate-800 hover:bg-slate-700 text-white`}
        >
          .
        </button>
        <button
          type="button"
          onClick={handleEquals}
          className={`${btnBase} bg-[#EA580C] hover:bg-[#C2410C] text-white`}
        >
          =
        </button>
      </div>
      <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
        No financial keys (mirrors test-center limits). History tape is a study aid for spotting keystroke mistakes.
      </p>
    </div>
  );
}
