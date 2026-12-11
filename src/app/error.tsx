"use client";

import * as Sentry from "@sentry/nextjs";
import Link from "next/link";
import { useEffect } from "react";
import PageShell from "@/components/shell/PageShell";

// App Router 约定文件：某个路由段渲染时抛出异常会落到这里（根 layout 本身的异常不算，
// 那个要用 global-error.tsx，本模板页面都很简单，暂时用不到）。static export 下这个
// 只在浏览器端触发，所以直接用 instrumentation-client.ts 里同一份 Sentry 上报错误。
export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <PageShell eyebrow="Error" title="Something went wrong" description="This page hit an error while rendering. You can try again, or head back home.">
      <div className="flex flex-wrap gap-4">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_var(--glow-accent)] transition-transform hover:-translate-y-0.5"
        >
          Try again
        </button>
        <Link href="/" className="inline-flex items-center px-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg">
          Back to home
        </Link>
      </div>
    </PageShell>
  );
}
