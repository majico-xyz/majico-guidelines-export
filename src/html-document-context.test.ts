import { describe, expect, it } from "vitest";
import { buildHtmlDocumentContext } from "./html-document-context.js";
import type { GuidelinesExportParams } from "./types.js";

const baseParams: GuidelinesExportParams = {
  productName: "Acme",
  brandStory: "We help founders ship credible brands.",
  competitivePositioning: "Founder-direct brand OS.",
  strongColorsSummary: "Warm primaries",
  tokensLight: {
    bg: "#fff",
    bgMuted: "#f0f0f0",
    text: "#111",
    textMuted: "#666",
    accent: "#0066cc",
    accentOn: "#fff",
    accentMuted: "#004499",
    border: "#ddd",
    accent2: "#aabbcc",
    accent3: "#ddeeff",
  },
  tokensDark: {
    bg: "#111",
    bgMuted: "#222",
    text: "#eee",
    textMuted: "#999",
    accent: "#3399ff",
    accentOn: "#fff",
    accentMuted: "#2266cc",
    border: "#333",
  },
  headingFont: "Poppins",
  bodyFont: "Inter",
  logoSvgDataUrl: null,
};

describe("buildHtmlDocumentContext", () => {
  it("builds archetype, tone, and competitor summaries", () => {
    const ctx = buildHtmlDocumentContext({
      ...baseParams,
      primaryArchetype: "creator",
      secondaryArchetype: "sage",
      archetypeBalance: 0.7,
      brandTones: [" Bold ", "", "Direct"],
      topCompetitors: [
        { name: "Rival", website: "https://rival.example", description: "" },
      ],
      stylePresetName: "Warm Editorial",
      stylePresetRationale: "Readable hierarchy",
      sectionsSnapshot: { overview: "Snapshot copy" },
      htmlLayout: "slides",
    });

    expect(ctx.archetypeBalanceSummary).toContain("Creator");
    expect(ctx.normalizedTones).toEqual(["Bold", "Direct"]);
    expect(ctx.competitorCards).toContain("Rival");
    expect(ctx.stylePresetName).toBe("Warm Editorial");
    expect(ctx.sectionsSnapshot?.overview).toBe("Snapshot copy");
    expect(ctx.htmlLayout).toBe("slides");
    expect(ctx.renderTokenRows(ctx.tokensLight)).toContain("--accent-2");
  });

  it("uses defaults when optional overview and competitor data are missing", () => {
    const ctx = buildHtmlDocumentContext(baseParams);
    expect(ctx.toneSentence).toBe("Warm, specific, founder-direct.");
    expect(ctx.competitorCards).toContain("No competitors captured yet");
    expect(ctx.heroHeadline).toContain("Acme");
  });

  it("keeps positioning line separate from competitive positioning copy", () => {
    const longCompetitive =
      "Unlike Microsoft Teams and Fireflies, MinuteForge turns standups into repo-native brand artifacts with positioning, palette, and copy in one founder-direct flow.";

    const ctx = buildHtmlDocumentContext({
      ...baseParams,
      competitivePositioning: longCompetitive,
      oneLiner: "Repo-native brand guidelines from a brief.",
    });

    expect(ctx.competitivePositioning).toBe(longCompetitive);
    expect(ctx.positioningLine).toBe(
      "Repo-native brand guidelines from a brief."
    );
    expect(ctx.positioningLine).not.toContain("Microsoft Teams");
  });
});
