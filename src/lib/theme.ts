export const THEME_BG = "#0F172A";
export const THEME_SURFACE = "#F8FAFC";
export const THEME_ACCENT = "#EA580C";
export const THEME_ACCENT_2 = "#1D4ED8";
export const THEME_FG = "#F8FAFC";
export const THEME_FG_MUTED = "#94A3B8";

export const THEME_ACCENT_GRADIENT = `linear-gradient(135deg, ${THEME_ACCENT}, #F59E0B)`;

export function hexToRgbComponents(hex: string): string {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `${r},${g},${b}`;
}
