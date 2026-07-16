import { describe, expect, it } from "vitest";
import { renderHtmlOverviewSections } from "./html-document-sections-overview.js";
import type { HtmlDocumentContext } from "./html-document-context.js";
import { DEFAULT_DARK, DEFAULT_LIGHT } from "./resolve-guideline-theme-tokens.js";

function baseContext(
  overrides: Partial<HtmlDocumentContext> = {}
): HtmlDocumentContext {
  return {
    productName: "Acme",
    brandStory: "Story",
    competitivePositioning: "Positioning",
    positioningAgainstSimilarNames: "Similar names",
    strongColorsSummary: null,
    tokensLight: DEFAULT_LIGHT,
    tokensDark: DEFAULT_DARK,
    headingFont: "Inter",
    bodyFont: "Inter",
    logoSvgDataUrl: null,
    htmlLayout: "doc",
    renderTokenRows: () => "<tr><td>--bg</td></tr>",
    archetypeBalanceSummary: "Sage 70% / Creator 30%",
    normalizedTones: [],
    competitorCards: "<article>Competitor</article>",
    competitorDimensionPanels: "<article>Matrix</article>",
    heroHeadline: "Hero",
    heroAccentLine: "Accent",
    heroSupport: "Support",
    sidebarNarrative: "Narrative",
    audienceLabel: "Founders",
    promiseLabel: "Ship faster",
    rationale: "Because",
    toneSentence: "Clear and confident.",
    positioningLine: "Own the wedge.",
    sectionsSnapshot: null,
    ...overrides,
  };
}

describe("renderHtmlOverviewSections", () => {
  it("renders overview hero accent on its own line", () => {
    const html = renderHtmlOverviewSections(baseContext());
    expect(html).toContain('<h1 class="display">Hero</h1>');
    expect(html).toContain('<p class="display-accent"><em>Accent</em></p>');
    expect(html).toContain('<p class="sublede">Support</p>');
    expect(html).not.toContain("<br /><em>");
  });

  it("renders color direction, logo, tones, and style preset blocks", () => {
    const html = renderHtmlOverviewSections(
      baseContext({
        strongColorsSummary: "Warm primaries",
        logoSvgDataUrl: "data:image/svg+xml,<svg/>",
        normalizedTones: ["clear", "practical"],
        stylePresetName: "Editorial",
        stylePresetRationale: "Matches the story tone.",
      })
    );

    expect(html).toContain("Warm primaries");
    expect(html).toContain('src="data:image/svg+xml,<svg/>"');
    expect(html).toContain("tone-chip");
    expect(html).toContain("Editorial");
    expect(html).toContain("Matches the story tone.");
  });

  it("renders placeholders when optional content is missing", () => {
    const html = renderHtmlOverviewSections(
      baseContext({
        brandStory: null,
        competitivePositioning: null,
        positioningAgainstSimilarNames: null,
        logoSvgDataUrl: null,
        normalizedTones: [],
        stylePresetName: null,
        stylePresetRationale: null,
      })
    );

    expect(html).not.toContain("Color direction");
    expect(html).toContain("Add a brand story");
    expect(html).toContain("No logo is selected yet");
    expect(html).toContain("No tone labels captured yet");
    expect(html).not.toContain("Style preset");
  });

  it("renders style preset name or rationale independently", () => {
    const nameOnly = renderHtmlOverviewSections(
      baseContext({ stylePresetName: "Editorial", stylePresetRationale: null })
    );
    expect(nameOnly).toContain("Editorial");
    expect(nameOnly).not.toContain("Rationale:");

    const rationaleOnly = renderHtmlOverviewSections(
      baseContext({
        stylePresetName: null,
        stylePresetRationale: "Readable hierarchy.",
      })
    );
    expect(rationaleOnly).toContain("Readable hierarchy.");
  });
});
