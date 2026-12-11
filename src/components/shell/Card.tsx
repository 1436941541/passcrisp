import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

// 图标徽标是唯一允许用满饱和度点缀色的地方——面积够小，三种色轮着用也不会显花。
const ACCENTS = {
  accent: "bg-accent/15 text-accent-soft",
  accent2: "bg-accent-2/15 text-accent-2-soft",
  neutral: "bg-fg-muted/15 text-fg-muted",
} as const;

export default function Card({
  icon: Icon,
  accent = "accent",
  title,
  description,
  href,
  children,
}: {
  icon?: LucideIcon;
  accent?: keyof typeof ACCENTS;
  title: string;
  description?: string;
  href?: string;
  children?: ReactNode;
}) {
  const body = (
    <div className="tt-card group flex h-full flex-col gap-4 p-6">
      {Icon && (
        <span
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${ACCENTS[accent]}`}
        >
          <Icon size={18} />
        </span>
      )}
      <div className="flex-1">
        <h3 className="font-display text-lg font-bold text-fg">{title}</h3>
        {description && <p className="mt-2 text-sm leading-relaxed text-fg-muted">{description}</p>}
      </div>
      {children}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {body}
      </Link>
    );
  }

  return body;
}
