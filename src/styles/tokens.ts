/**
 * Every text/background pairing the site actually uses, as hex.
 *
 * Transcribed from docs/design.md · direction "Green Field". MUST mirror the @theme block
 * in index.css. `src/test/tokens.test.ts` asserts each pair meets its WCAG threshold
 * (4.5 for body text, 3 for large text ≥ 24px / 18.66px bold and for UI boundaries).
 *
 * `line` is a DECORATIVE hairline (1.2:1) and carries no row: it separates, it never
 * identifies a control. Anything that bounds an input uses `line-strong`.
 *
 * Note the two deliberate departures from the reference site, both a11y corrections:
 * its green (#2fac66) fails at 2.91:1 under white text and as text on white, and its body
 * grey (#767e87) fails at 4.11:1. Ours are the same colours pushed until they pass.
 */

export interface TokenPair {
  name: string;
  fg: string;
  bg: string;
  /** 4.5 = normal text, 3 = large text or non-text UI. */
  min: 4.5 | 3;
}

export const colors = {
  bg: "#ffffff",
  surface: "#ffffff",
  surface2: "#e8eef2",
  surface3: "#f4f7f9",

  ink: "#0a0a0a",
  ink2: "#3b4952",
  ink3: "#5c6870",

  line: "#dfe6ea",
  lineStrong: "#767e87",

  accent: "#0f7a45",
  accentHover: "#0b5e35",
  accentInk: "#ffffff",
  accentSoft: "#e6f2ec",

  dark: "#0a0a0a",
  dark2: "#16191b",
  darkInk: "#ffffff",
  darkInk2: "#c9d1d6",
  darkLine: "#2a2f33",

  danger: "#b3202a",
  dangerBg: "#fbeaea",
} as const;

const c = colors;

export const PAIRS: TokenPair[] = [
  /* ink on paper */
  { name: "ink on bg", fg: c.ink, bg: c.bg, min: 4.5 },
  { name: "ink on surface-2", fg: c.ink, bg: c.surface2, min: 4.5 },
  { name: "ink on surface-3", fg: c.ink, bg: c.surface3, min: 4.5 },
  { name: "ink on accent-soft", fg: c.ink, bg: c.accentSoft, min: 4.5 },
  { name: "ink-2 on bg", fg: c.ink2, bg: c.bg, min: 4.5 },
  { name: "ink-2 on surface-2", fg: c.ink2, bg: c.surface2, min: 4.5 },
  { name: "ink-2 on surface-3", fg: c.ink2, bg: c.surface3, min: 4.5 },
  { name: "ink-3 on bg", fg: c.ink3, bg: c.bg, min: 4.5 },
  { name: "ink-3 on surface-2", fg: c.ink3, bg: c.surface2, min: 4.5 },
  { name: "ink-3 on surface-3", fg: c.ink3, bg: c.surface3, min: 4.5 },

  /* green */
  { name: "accent eyebrow on bg", fg: c.accent, bg: c.bg, min: 4.5 },
  { name: "accent eyebrow on surface-2", fg: c.accent, bg: c.surface2, min: 4.5 },
  { name: "accent eyebrow on surface-3", fg: c.accent, bg: c.surface3, min: 4.5 },
  { name: "accent on accent-soft", fg: c.accent, bg: c.accentSoft, min: 4.5 },
  { name: "accent-ink on accent (button)", fg: c.accentInk, bg: c.accent, min: 4.5 },
  { name: "accent-ink on accent-hover", fg: c.accentInk, bg: c.accentHover, min: 4.5 },

  /* near-black field: header bar, hero scrim, tile overlay, dark sections */
  { name: "dark-ink on dark", fg: c.darkInk, bg: c.dark, min: 4.5 },
  { name: "dark-ink on dark-2", fg: c.darkInk, bg: c.dark2, min: 4.5 },
  { name: "dark-ink-2 on dark", fg: c.darkInk2, bg: c.dark, min: 4.5 },
  { name: "dark-ink-2 on dark-2", fg: c.darkInk2, bg: c.dark2, min: 4.5 },
  { name: "dark on dark-ink (inverted button)", fg: c.dark, bg: c.darkInk, min: 4.5 },

  /* status */
  { name: "danger on bg", fg: c.danger, bg: c.bg, min: 4.5 },
  { name: "danger on danger-bg", fg: c.danger, bg: c.dangerBg, min: 4.5 },

  /* non-text UI boundaries */
  { name: "line-strong on bg (input border)", fg: c.lineStrong, bg: c.bg, min: 3 },
  { name: "line-strong on surface-2 (input border)", fg: c.lineStrong, bg: c.surface2, min: 3 },
  { name: "accent focus ring on bg", fg: c.accent, bg: c.bg, min: 3 },
  { name: "white focus ring on accent field", fg: c.darkInk, bg: c.accent, min: 3 },
  { name: "white border on accent field (input)", fg: c.darkInk, bg: c.accent, min: 3 },
];
