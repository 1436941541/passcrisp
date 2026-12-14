"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type PvuvFn = (cmd: string, event: string, props?: Record<string, string | number>) => void;

const INTERACTIVE =
  'a,button,input,select,textarea,summary,label,[role="button"],[role="link"],[role="tab"],[role="checkbox"],[role="switch"],[contenteditable="true"],[data-interactive]';

const IGNORE_DEAD_TAGS = new Set([
  "html",
  "body",
  "main",
  "section",
  "article",
  "header",
  "footer",
  "nav",
  "p",
  "li",
]);

function isMeaningfulDeadTarget(el: Element): boolean {
  const tag = el.tagName.toLowerCase();
  if (IGNORE_DEAD_TAGS.has(tag)) return false;
  if (tag === "img" || tag === "svg" || tag === "path" || tag === "canvas") return true;
  const txt = (el.textContent || "").trim();
  if (!txt) return false;
  if ((tag === "div" || tag === "ul" || tag === "ol") && txt.length > 120) return false;
  return true;
}

export function trackPvuvEvent(event: string, props: Record<string, string | number>) {
  try {
    const fn = (window as unknown as { pvuv?: PvuvFn }).pvuv;
    if (typeof fn === "function") fn("event", event, props);
  } catch {
    // Telemetry must never break exam flow
  }
}

function describeEl(el: Element | null): string {
  if (!el) return "unknown";
  const tag = el.tagName.toLowerCase();
  const id = el.id ? `#${el.id.slice(0, 32)}` : "";
  const cls =
    typeof el.className === "string"
      ? el.className
          .trim()
          .split(/\s+/)
          .filter((c) => c && !c.includes(":") && !c.includes("["))
          .slice(0, 2)
          .map((c) => `.${c.slice(0, 24)}`)
          .join("")
      : "";
  return `${tag}${id}${cls}`.slice(0, 80);
}

function viewportBucket(): string {
  return window.innerWidth < 768 ? "mobile" : "desktop";
}

export default function UxProbe() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    const firedScroll = new Set<number>();
    const firedCta = new Set<string>();
    const clicks: Array<{ t: number; x: number; y: number }> = [];
    let deadCount = 0;
    let rageCount = 0;
    let errCount = 0;

    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      const now = Date.now();
      const vp = viewportBucket();

      if (!target.closest("[data-ux-allow-rapid]")) {
        clicks.push({ t: now, x: e.clientX, y: e.clientY });
        while (clicks.length && now - clicks[0].t > 1000) clicks.shift();
        if (clicks.length >= 3 && rageCount < 3) {
          const recent = clicks.slice(-3);
          const near = recent.every(
            (c) => Math.hypot(c.x - e.clientX, c.y - e.clientY) <= 40,
          );
          if (near) {
            rageCount += 1;
            clicks.length = 0;
            trackPvuvEvent("rage_click", { selector: describeEl(target), vp, path: pathname });
          }
        }
      }

      if (deadCount < 5 && !target.closest(INTERACTIVE) && isMeaningfulDeadTarget(target)) {
        const sel = window.getSelection?.()?.toString().trim();
        if (!sel) {
          deadCount += 1;
          const txt = (target.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
          trackPvuvEvent("dead_click", { selector: describeEl(target), text: txt, vp, path: pathname });
        }
      }
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const maxH = doc.scrollHeight;
      if (maxH <= window.innerHeight * 1.2) return;
      const pct = Math.min(100, Math.round(((window.scrollY + window.innerHeight) / maxH) * 100));
      for (const mark of [25, 50, 75, 90]) {
        if (pct >= mark && !firedScroll.has(mark)) {
          firedScroll.add(mark);
          trackPvuvEvent("scroll_depth", { depth: mark, vp: viewportBucket(), path: pathname });
        }
      }
    };

    const onError = (e: ErrorEvent) => {
      if (errCount >= 3) return;
      errCount += 1;
      const msg = (e.message || "script_error").slice(0, 120);
      const file = (e.filename || "").split("/").pop()?.slice(0, 40) || "";
      const loc = file ? `${file}:${e.lineno || 0}` : "";
      trackPvuvEvent("js_error", { msg, loc, vp: viewportBucket(), path: pathname });
    };

    const onRejection = (e: PromiseRejectionEvent) => {
      if (errCount >= 3) return;
      errCount += 1;
      const msg = String(e.reason ?? "unhandled_rejection").slice(0, 120);
      trackPvuvEvent("js_error", { msg, loc: "promise", vp: viewportBucket(), path: pathname });
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      const ctas = document.querySelectorAll<HTMLElement>("[data-ux-cta]");
      if (ctas.length) {
        io = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              const name = (entry.target as HTMLElement).dataset.uxCta || "cta";
              if (firedCta.has(name)) continue;
              firedCta.add(name);
              trackPvuvEvent("cta_visible", { cta: name, vp: viewportBucket(), path: pathname });
            }
          },
          { threshold: 0.5 },
        );
        ctas.forEach((el) => io?.observe(el));
      }
    }

    document.addEventListener("click", onClick, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
