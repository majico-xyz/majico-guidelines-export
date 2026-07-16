import { describe, expect, it } from "vitest";
import {
  DEFAULT_DARK,
  DEFAULT_LIGHT,
  isUsableDarkBackground,
  relativeLuminance,
  resolveGuidelineThemeTokens,
} from "./resolve-guideline-theme-tokens.js";

describe("resolveGuidelineThemeTokens", () => {
  it("rejects dark bg that matches light bg and falls back to snapshot", () => {
    const { tokensDark } = resolveGuidelineThemeTokens({
      paletteTokens: {
        light: {
          bg: "#f7f4ed",
          text: "#1f1f22",
          accent: "#5b3df5",
        },
        dark: {
          bg: "#f7f4ed",
          text: "#f5f2eb",
          accent: "#5b3df5",
        },
      },
      snapshot: {
        palettes: [
          {
            palette: {
              light: {
                ...DEFAULT_LIGHT,
                bg: "#f7f4ed",
                text: "#1f1f22",
                accent: "#5b3df5",
              },
              dark: {
                ...DEFAULT_DARK,
                bg: "#0a0a0a",
                text: "#fafafa",
                accent: "#8b74ff",
              },
            },
          },
        ],
      },
    });

    expect(tokensDark.bg).toBe("#0a0a0a");
  });

  it("uses default dark bg when palette and snapshot lack usable dark bg", () => {
    const { tokensDark } = resolveGuidelineThemeTokens({
      paletteTokens: {
        light: { bg: "#f7f4ed", text: "#1f1f22", accent: "#5b3df5" },
        dark: { accent: "#5b3df5" },
      },
      snapshot: null,
    });

    expect(tokensDark.bg).toBe(DEFAULT_DARK.bg);
  });

  it("keeps valid persisted dark tokens", () => {
    const { tokensDark } = resolveGuidelineThemeTokens({
      paletteTokens: {
        light: { bg: "#f7f4ed", text: "#1f1f22", accent: "#5b3df5" },
        dark: { bg: "#17171c", text: "#f5f2eb", accent: "#5b3df5" },
      },
      snapshot: null,
    });

    expect(tokensDark.bg).toBe("#17171c");
  });

  it("reads palette from suggestedVariations when palettes are absent", () => {
    const { tokensLight } = resolveGuidelineThemeTokens({
      paletteTokens: null,
      snapshot: {
        suggestedVariations: [
          {
            palette: {
              light: { ...DEFAULT_LIGHT, accent: "#112233" },
              dark: { ...DEFAULT_DARK, bg: "#101010" },
            },
          },
        ],
      },
    });
    expect(tokensLight.accent).toBe("#112233");
  });

  it("merges optional accent2 and accent3 tokens", () => {
    const { tokensLight } = resolveGuidelineThemeTokens({
      paletteTokens: {
        light: {
          ...DEFAULT_LIGHT,
          accent2: "#aabbcc",
          accent3: "#ddeeff",
        },
      },
      snapshot: null,
    });
    expect(tokensLight.accent2).toBe("#aabbcc");
    expect(tokensLight.accent3).toBe("#ddeeff");
  });

  it("reads palette from palettes when suggestedVariations are absent", () => {
    const { tokensLight } = resolveGuidelineThemeTokens({
      paletteTokens: null,
      snapshot: {
        palettes: [
          {
            palette: {
              light: { ...DEFAULT_LIGHT, accent: "#445566" },
              dark: { ...DEFAULT_DARK, bg: "#101010" },
            },
          },
        ],
      },
    });
    expect(tokensLight.accent).toBe("#445566");
  });

  it("uses default light theme when palette has no light tokens", () => {
    const { tokensLight } = resolveGuidelineThemeTokens({
      paletteTokens: {},
      snapshot: null,
    });
    expect(tokensLight).toEqual(DEFAULT_LIGHT);
  });

  it("skips unusable dark candidates and uses the next usable palette", () => {
    const { tokensDark } = resolveGuidelineThemeTokens({
      paletteTokens: {
        light: { bg: "#ffffff", text: "#111111", accent: "#0055ff" },
        dark: { bg: "#ffffff", text: "#111111", accent: "#0055ff" },
      },
      snapshot: {
        palettes: [
          {
            palette: {
              light: {
                ...DEFAULT_LIGHT,
                bg: "#ffffff",
                text: "#111111",
                accent: "#0055ff",
              },
              dark: {
                ...DEFAULT_DARK,
                bg: "#17171c",
                text: "#f5f2eb",
                accent: "#0055ff",
              },
            },
          },
        ],
      },
    });
    expect(tokensDark.bg).toBe("#17171c");
  });

  it("merges snapshot light palette when persisted palette is absent", () => {
    const { tokensLight } = resolveGuidelineThemeTokens({
      paletteTokens: null,
      snapshot: {
        palettes: [
          {
            palette: {
              light: {
                ...DEFAULT_LIGHT,
                bg: "#eeeeee",
                text: "#111111",
                accent: "#0055ff",
              },
              dark: DEFAULT_DARK,
            },
          },
        ],
      },
    });
    expect(tokensLight.bg).toBe("#eeeeee");
  });

  it("supports dark-theme usability without a light background reference", () => {
    expect(isUsableDarkBackground("#0a0a0a", undefined)).toBe(true);
  });

  it("uses persisted dark palette when it is visibly darker than light", () => {
    const { tokensDark } = resolveGuidelineThemeTokens({
      paletteTokens: {
        light: { bg: "#ffffff", text: "#111111", accent: "#0055ff" },
        dark: { bg: "#101010", text: "#f5f2eb", accent: "#0055ff" },
      },
      snapshot: null,
    });
    expect(tokensDark.bg).toBe("#101010");
  });

  it("falls back to default dark tokens when no candidate is usable", () => {
    const { tokensDark } = resolveGuidelineThemeTokens({
      paletteTokens: {
        light: { bg: "#ffffff", text: "#111111", accent: "#0055ff" },
        dark: { bg: "#fefefe", text: "#111111", accent: "#0055ff" },
      },
      snapshot: {
        palettes: [
          {
            palette: {
              light: DEFAULT_LIGHT,
              dark: {
                ...DEFAULT_DARK,
                bg: "#fafafa",
                text: "#111111",
                accent: "#0055ff",
              },
            },
          },
        ],
      },
    });
    expect(tokensDark.bg).toBe(DEFAULT_DARK.bg);
  });

  it("forces default dark background when merged dark theme is too light", () => {
    const { tokensDark } = resolveGuidelineThemeTokens({
      paletteTokens: {
        light: { bg: "#ffffff", text: "#111111", accent: "#0055ff" },
        dark: { bg: "#f4f4f4", text: "#111111", accent: "#0055ff" },
      },
      snapshot: null,
    });
    expect(tokensDark.bg).toBe(DEFAULT_DARK.bg);
  });

  it("forces default dark background when light and dark backgrounds match", () => {
    const { tokensDark } = resolveGuidelineThemeTokens({
      paletteTokens: {
        light: { bg: "#0a0a0a", text: "#fafafa", accent: "#ffffff" },
        dark: { bg: "#0a0a0a", text: "#fafafa", accent: "#ffffff" },
      },
      snapshot: null,
    });
    expect(tokensDark.bg).toBe(DEFAULT_DARK.bg);
  });

  it("merges sparse light palette fields with defaults", () => {
    const { tokensLight } = resolveGuidelineThemeTokens({
      paletteTokens: {
        light: {
          accent: "#ff0000",
          accentOn: "#000000",
          accentMuted: "#990000",
        },
      },
      snapshot: null,
    });
    expect(tokensLight.accent).toBe("#ff0000");
    expect(tokensLight.bg).toBe(DEFAULT_LIGHT.bg);
    expect(tokensLight.accentOn).toBe("#000000");
    expect(tokensLight.accentMuted).toBe("#990000");
  });
  it("merges dark palette fields with defaults when accent is omitted", () => {
    const { tokensDark } = resolveGuidelineThemeTokens({
      paletteTokens: {
        light: { bg: "#ffffff", text: "#111111", accent: "#0055ff" },
        dark: { bg: "#17171c", text: "#f5f2eb" },
      },
      snapshot: null,
    });
    expect(tokensDark.accent).toBe(DEFAULT_DARK.accent);
    expect(tokensDark.bg).toBe("#17171c");
  });
});

describe("isUsableDarkBackground", () => {
  it("returns false when dark bg equals light bg", () => {
    expect(isUsableDarkBackground("#f7f4ed", "#f7f4ed")).toBe(false);
  });

  it("returns true for a visibly darker background", () => {
    expect(isUsableDarkBackground("#17171c", "#f7f4ed")).toBe(true);
  });

  it("returns false for missing or invalid backgrounds", () => {
    expect(isUsableDarkBackground("", "#fff")).toBe(false);
    expect(isUsableDarkBackground("not-a-color", "#fff")).toBe(false);
    expect(isUsableDarkBackground("#888888", "#777777")).toBe(false);
  });
});

describe("relativeLuminance", () => {
  it("supports 3- and 4-digit hex colors", () => {
    expect(relativeLuminance("#fff")).toBeCloseTo(1, 5);
    expect(relativeLuminance("#000")).toBeCloseTo(0, 5);
    expect(relativeLuminance("#abc")).not.toBeNull();
  });

  it("returns null for blank or invalid hex", () => {
    expect(relativeLuminance("   ")).toBeNull();
    expect(relativeLuminance("bad")).toBeNull();
  });

  it("uses gamma-corrected channel luminance for mid tones", () => {
    expect(relativeLuminance("#808080")).toBeGreaterThan(0.2);
    expect(relativeLuminance("#808080")).toBeLessThan(0.4);
  });
});
