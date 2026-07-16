import type { PaletteTokens } from "@majico-xyz/palette";
import type { ThemeTokensExport } from "./types.js";

export const DEFAULT_LIGHT: ThemeTokensExport = {
  bg: "#ffffff",
  bgMuted: "#f4f4f5",
  text: "#0a0a0a",
  textMuted: "#52525b",
  accent: "#64748b",
  accentOn: "#fafafa",
  accentMuted: "#475569",
  border: "#e4e4e7",
};

export const DEFAULT_DARK: ThemeTokensExport = {
  bg: "#0a0a0a",
  bgMuted: "#27272a",
  text: "#fafafa",
  textMuted: "#a1a1aa",
  accent: "#94a3b8",
  accentOn: "#0a0a0a",
  accentMuted: "#64748b",
  border: "#3f3f46",
};

function normalizeHex(value: string | undefined): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  return value.trim().toLowerCase();
}

function parseHexRgb(hex: string): [number, number, number] | null {
  const normalized = normalizeHex(hex);
  if (!normalized) return null;
  const raw =
    normalized.startsWith("#") && normalized.length === 4
      ? `#${normalized[1]}${normalized[1]}${normalized[2]}${normalized[2]}${normalized[3]}${normalized[3]}`
      : normalized;
  if (!/^#[0-9a-f]{6}$/.test(raw)) return null;
  return [
    parseInt(raw.slice(1, 3), 16),
    parseInt(raw.slice(3, 5), 16),
    parseInt(raw.slice(5, 7), 16),
  ];
}

function channelLuminance(channel: number): number {
  const value = channel / 255;
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number | null {
  const rgb = parseHexRgb(hex);
  if (!rgb) return null;
  const [r, g, b] = rgb;
  return (
    0.2126 * channelLuminance(r) +
    0.7152 * channelLuminance(g) +
    0.0722 * channelLuminance(b)
  );
}

/** True when a dark-theme background is present and visibly darker than light bg. */
export function isUsableDarkBackground(
  darkBg: string | undefined,
  lightBg: string | undefined
): boolean {
  if (!darkBg?.trim()) return false;
  const darkNorm = normalizeHex(darkBg);
  const lightNorm = lightBg ? normalizeHex(lightBg) : null;
  if (darkNorm && lightNorm && darkNorm === lightNorm) return false;

  const darkLum = relativeLuminance(darkBg);
  if (darkLum == null) return false;
  if (lightBg) {
    const lightLum = relativeLuminance(lightBg);
    if (lightLum != null && darkLum >= lightLum - 0.02) return false;
  }
  return darkLum < 0.45;
}

function mergeThemeTokens(
  partial: Record<string, string> | undefined,
  defaults: ThemeTokensExport
): ThemeTokensExport {
  return {
    bg: partial?.bg ?? defaults.bg,
    bgMuted: partial?.bgMuted ?? defaults.bgMuted,
    text: partial?.text ?? defaults.text,
    textMuted: partial?.textMuted ?? defaults.textMuted,
    accent: partial?.accent ?? defaults.accent,
    accentOn: partial?.accentOn ?? defaults.accentOn,
    accentMuted: partial?.accentMuted ?? defaults.accentMuted,
    border: partial?.border ?? defaults.border,
    accent2: partial?.accent2 ?? defaults.accent2,
    accent3: partial?.accent3 ?? defaults.accent3,
  };
}

type SnapshotPaletteSource = {
  palettes?: Array<{ palette?: PaletteTokens }>;
  suggestedVariations?: Array<{ palette?: PaletteTokens }>;
};

function snapshotPalette(
  snapshot: SnapshotPaletteSource | null | undefined
): PaletteTokens | null {
  return (
    snapshot?.palettes?.[0]?.palette ??
    snapshot?.suggestedVariations?.[0]?.palette ??
    null
  );
}

export type GuidelinePaletteInput =
  | PaletteTokens
  | {
      light?: Record<string, string>;
      dark?: Record<string, string>;
    };

export function resolveGuidelineThemeTokens(options: {
  paletteTokens: GuidelinePaletteInput | null;
  snapshot?: SnapshotPaletteSource | null;
}): { tokensLight: ThemeTokensExport; tokensDark: ThemeTokensExport } {
  const paletteFromSnapshot = snapshotPalette(options.snapshot);

  const tokensLight = options.paletteTokens?.light
    ? mergeThemeTokens(
        options.paletteTokens.light as unknown as Record<string, string>,
        DEFAULT_LIGHT
      )
    : paletteFromSnapshot?.light
      ? mergeThemeTokens(
          paletteFromSnapshot.light as unknown as Record<string, string>,
          DEFAULT_LIGHT
        )
      : DEFAULT_LIGHT;

  const darkCandidates = [
    options.paletteTokens?.dark as unknown as
      Record<string, string> | undefined,
    paletteFromSnapshot?.dark as Record<string, string> | undefined,
  ];

  let darkPartial: Record<string, string> | undefined;
  for (const candidate of darkCandidates) {
    if (!candidate) continue;
    if (isUsableDarkBackground(candidate.bg, tokensLight.bg)) {
      darkPartial = candidate;
      break;
    }
  }

  const tokensDark = darkPartial
    ? mergeThemeTokens(darkPartial, DEFAULT_DARK)
    : DEFAULT_DARK;

  if (!isUsableDarkBackground(tokensDark.bg, tokensLight.bg)) {
    tokensDark.bg = DEFAULT_DARK.bg;
  }

  return { tokensLight, tokensDark };
}
