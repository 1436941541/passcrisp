import * as Sentry from "@sentry/nextjs";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
  Sentry.init({
    dsn,

    sendDefaultPii: false,

    // Only record a replay when something actually breaks.
    replaysSessionSampleRate: 0,
    replaysOnErrorSampleRate: 1.0,

    integrations: [Sentry.replayIntegration()],

    // Ad-blockers / privacy extensions kill GA + Clarity requests; treat as noise, not a bug.
    // Crypto wallet extensions inject a script into every page to expose window.ethereum —
    // their internal errors have nothing to do with this site but still fire in the page's
    // global error handler.
    denyUrls: [
      /google-analytics\.com/i,
      /googletagmanager\.com/i,
      /clarity\.ms/i,
      /\/gtag\/js/i,
      /^chrome-extension:\/\//i,
      /^moz-extension:\/\//i,
      /^safari-web-extension:\/\//i,
    ],
    ignoreErrors: [/MetaMask/i, /webext-bridge/i, /enkrypt/i],

    tracesSampleRate: 0,
  });
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
