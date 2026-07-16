import { buildCompetitorDimensionsHtml } from "@majico-xyz/competitors";
import {
  deriveEffectivePositioning,
  derivePositioningLine,
} from "@majico-xyz/brand";
import type { GuidelinesExportParams, ThemeTokensExport } from "./types.js";
import { escapeHtml, formatArchetypeLabel } from "./utils.js";

export type HtmlDocumentContext = {
  productName: string;
  brandStory: string | null;
  competitivePositioning: string | null;
  positioningAgainstSimilarNames: string | null;
  strongColorsSummary: string | null;
  tokensLight: ThemeTokensExport;
  tokensDark: ThemeTokensExport;
  headingFont: string;
  bodyFont: string;
  logoSvgDataUrl: string | null;
  stylePresetName?: string | null;
  stylePresetRationale?: string | null;
  htmlLayout: "doc" | "slides";
  renderTokenRows: (tokens: ThemeTokensExport) => string;
  archetypeBalanceSummary: string;
  normalizedTones: string[];
  competitorCards: string;
  competitorDimensionPanels: string;
  heroHeadline: string;
  heroAccentLine: string;
  heroSupport: string;
  sidebarNarrative: string;
  audienceLabel: string;
  promiseLabel: string;
  rationale: string;
  toneSentence: string;
  positioningLine: string;
  sectionsSnapshot: Record<string, string> | null;
};

export function buildHtmlDocumentContext(
  params: GuidelinesExportParams
): HtmlDocumentContext {
  const {
    productName,
    brandStory,
    competitivePositioning,
    positioningAgainstSimilarNames,
    strongColorsSummary,
    tokensLight,
    tokensDark,
    headingFont,
    bodyFont,
    logoSvgDataUrl,
    stylePresetName,
    stylePresetRationale,
    brandTones,
    primaryArchetype,
    secondaryArchetype,
    archetypeBalance,
    topCompetitors,
    competitorDimensions,
    overviewSnapshot,
    sectionsSnapshot = null,
    htmlLayout = "doc",
  } = params;

  const renderTokenRows = (tokens: ThemeTokensExport) =>
    [
      ["--bg", tokens.bg],
      ["--bg-muted", tokens.bgMuted],
      ["--text", tokens.text],
      ["--text-muted", tokens.textMuted],
      ["--accent", tokens.accent],
      ["--accent-on", tokens.accentOn],
      ["--accent-muted", tokens.accentMuted],
      ...(tokens.accent2 ? [["--accent-2", tokens.accent2] as const] : []),
      ...(tokens.accent3 ? [["--accent-3", tokens.accent3] as const] : []),
      ["--border", tokens.border],
    ]
      .map(
        ([name, value]) =>
          `<tr><td><code>${escapeHtml(name)}</code></td><td><span class="swatch" style="background:${escapeHtml(value)}" aria-hidden="true"></span>${escapeHtml(value)}</td><td>${escapeHtml(
            name === "--accent"
              ? "Primary interaction and highlights."
              : name === "--accent-on"
                ? "Text/icon color used on accent surfaces."
                : name === "--border"
                  ? "Subtle structure and separation."
                  : "Background or copy system role."
          )}</td></tr>`
      )
      .join("");

  const formattedPrimaryArchetype = formatArchetypeLabel(primaryArchetype);
  const formattedSecondaryArchetype = formatArchetypeLabel(secondaryArchetype);
  const archetypePct =
    typeof archetypeBalance === "number" && Number.isFinite(archetypeBalance)
      ? Math.min(1, Math.max(0, archetypeBalance))
      : 0.5;
  const archetypeBalanceSummary =
    formattedPrimaryArchetype && formattedSecondaryArchetype
      ? `${formattedPrimaryArchetype} ${Math.round(
          archetypePct * 100
        )}% / ${formattedSecondaryArchetype} ${Math.round(
          (1 - archetypePct) * 100
        )}%`
      : (formattedPrimaryArchetype ?? formattedSecondaryArchetype ?? "Not set");

  const normalizedTones =
    Array.isArray(brandTones) && brandTones.length > 0
      ? brandTones
          .map((tone) => tone.trim())
          .filter(Boolean)
          .slice(0, 8)
      : [];
  const normalizedCompetitors =
    Array.isArray(topCompetitors) && topCompetitors.length > 0
      ? topCompetitors.filter((entry) => entry && entry.name).slice(0, 8)
      : [];

  const heroHeadline =
    overviewSnapshot?.heroHeadline?.trim() || `${productName} brand toolkit`;
  const heroAccentLine =
    overviewSnapshot?.heroAccentLine?.trim() || `${productName} brand toolkit`;
  const heroSupport =
    overviewSnapshot?.heroSupport?.trim() ||
    `Private agent workflows for ${productName}.`;
  const sidebarNarrative =
    overviewSnapshot?.sidebarNarrative?.trim() ||
    "A compact playbook that turns strategy, color, type, and logo decisions into production defaults.";
  const audienceLabel =
    overviewSnapshot?.audienceLabel?.trim() || "SaaS founders";
  const promiseLabel =
    overviewSnapshot?.promiseLabel?.trim() || "Studio polish, solo speed";
  const rationale =
    overviewSnapshot?.rationale?.trim() ||
    "Generated from brand workflow context.";

  const effectivePositioning = deriveEffectivePositioning({
    competitivePositioning,
    nicheIntent: params.nicheIntent,
    brandStory,
    oneLiner: params.oneLiner,
    tagline: params.tagline,
    audience: params.audience,
    productName,
    nicheKeywords: params.nicheKeywords ?? undefined,
  });

  const toneSentence =
    normalizedTones.length > 0
      ? `${normalizedTones.join(", ")}.`
      : "Warm, specific, founder-direct.";
  const positioningLine = derivePositioningLine({
    brandStory,
    oneLiner: params.oneLiner,
    tagline: params.tagline,
    audience: params.audience,
    productName,
    heroSupport,
  });
  const resolvedCompetitivePositioning =
    competitivePositioning?.trim() || effectivePositioning;

  const competitorCards =
    normalizedCompetitors.length > 0
      ? normalizedCompetitors
          .map(
            (competitor) => `<article class="panel">
          <h4>${escapeHtml(competitor.name)}</h4>
          ${
            competitor.website
              ? `<p class="tiny">${escapeHtml(competitor.website)}</p>`
              : ""
          }
          <p>${escapeHtml(competitor.description?.trim() || "No description captured yet.")}</p>
        </article>`
          )
          .join("")
      : `<article class="panel"><h4>Competitive set</h4><p>No competitors captured yet. Add competitors in workflow to unlock this section.</p></article>`;

  const competitorDimensionPanels = buildCompetitorDimensionsHtml(
    competitorDimensions ?? null,
    escapeHtml
  );

  return {
    productName,
    brandStory,
    competitivePositioning: resolvedCompetitivePositioning,
    positioningAgainstSimilarNames: positioningAgainstSimilarNames ?? null,
    strongColorsSummary,
    tokensLight,
    tokensDark,
    headingFont,
    bodyFont,
    logoSvgDataUrl,
    stylePresetName,
    stylePresetRationale,
    htmlLayout,
    renderTokenRows,
    archetypeBalanceSummary,
    normalizedTones,
    competitorCards,
    competitorDimensionPanels,
    heroHeadline,
    heroAccentLine,
    heroSupport,
    sidebarNarrative,
    audienceLabel,
    promiseLabel,
    rationale,
    toneSentence,
    positioningLine,
    sectionsSnapshot: sectionsSnapshot ?? null,
  };
}
