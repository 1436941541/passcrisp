import type { ReactNode } from "react";

// 效果演示区——放"处理前/处理后"对比图（图片/文件类工具）或一张操作 GIF
// （其他交互类工具），比大段文字更能让访客相信"这工具真能用"。
// 新站接入真实工具后，把 <Placeholder> 换成真实截图/GIF（<img> 或 <video>），
// 其余结构不用动；截图记得写 alt，这块内容本身也是可索引的 SEO 素材。
export default function Showcase({
  eyebrow = "Demo",
  mode = "compare",
  beforeLabel = "Before",
  afterLabel = "After",
  mediaLabel = "Demo GIF",
  hintLabel = "Replace with a real screenshot / GIF",
  caption,
}: {
  eyebrow?: string;
  mode?: "compare" | "media";
  beforeLabel?: string;
  afterLabel?: string;
  mediaLabel?: string;
  hintLabel?: string;
  caption?: ReactNode;
}) {
  return (
    <section className="mt-16">
      <h2 className="font-display mb-6 text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
        {eyebrow}
      </h2>
      <div className="tt-card p-6 sm:p-8">
        {mode === "compare" ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Placeholder label={beforeLabel} hint={hintLabel} />
            <Placeholder label={afterLabel} hint={hintLabel} />
          </div>
        ) : (
          <Placeholder label={mediaLabel} hint={hintLabel} />
        )}
        {caption && <p className="mt-5 text-sm leading-relaxed text-fg-muted">{caption}</p>}
      </div>
    </section>
  );
}

function Placeholder({ label, hint }: { label: string; hint: string }) {
  return (
    <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[color:var(--border-strong)] bg-white/[0.02] text-center">
      <span className="text-xs font-medium tracking-[0.2em] text-fg-muted uppercase">
        {label}
      </span>
      <span className="text-[11px] text-fg-muted/60">{hint}</span>
    </div>
  );
}
