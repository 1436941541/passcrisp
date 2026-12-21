import type { Locale } from "@/lib/i18n";

export const CANONICAL_ORIGIN = "https://passcrisp.com";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? CANONICAL_ORIGIN;
export const IS_PREVIEW_HOST = SITE_URL !== CANONICAL_ORIGIN;

export const SITE_NAME = "PassCrisp";
export const SITE_NAME_EN = "PassCrisp";
export const SITE_LANG = "en";
export const CONTACT_EMAIL = "hello@passcrisp.com";

export const SITE_DESCRIPTION =
  "Free, no-signup U.S. license and certification practice exams with official exam blueprints, timed simulations, and statute-backed answer explanations. Start practicing Real Estate and 2025/2026 U.S. Citizenship tests instantly.";

export const SITE_KEYWORDS = [
  "free certification practice exams",
  "real estate exam practice test",
  "florida real estate exam practice test",
  "us citizenship practice test",
  "us citizenship test 128 questions",
];

export const SITE_SAME_AS: string[] = [];

type LocaleLinks = Record<Locale, { href: string; label: string }[]>;

export const NAV_LINKS: LocaleLinks = {
  en: [
    { href: "/", label: "Home" },
    { href: "/real-estate", label: "Real Estate" },
    { href: "/us-citizenship", label: "U.S. Citizenship" },
    { href: "/changelog", label: "Changelog" },
    { href: "/about", label: "About" },
  ],
  zh: [
    { href: "/", label: "Home" },
    { href: "/real-estate", label: "Real Estate" },
    { href: "/us-citizenship", label: "U.S. Citizenship" },
  ],
};

export const FOOTER_LINKS: LocaleLinks = {
  en: [
    { href: "/real-estate", label: "Real Estate Exams" },
    { href: "/real-estate/florida-practice-test", label: "Florida Real Estate" },
    { href: "/us-citizenship", label: "U.S. Citizenship Test" },
    { href: "/changelog", label: "Changelog" },
    { href: "/about", label: "About" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
  zh: [
    { href: "/about", label: "About" },
    { href: "/privacy", label: "Privacy Policy" },
  ],
};
