import { buildCompetitorDimensionsMarkdown } from "@majico-xyz/competitors";
import { deriveEffectivePositioning } from "@majico-xyz/brand";
import type { GuidelinesExportParams } from "./types.js";

export function buildGuidelinesMarkdown(
  params: GuidelinesExportParams
): string {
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
    sectionsSnapshot,
    competitorDimensions,
  } = params;

  const swatch = (hex: string) =>
    `<span style="display:inline-block;width:1.4em;height:1em;border-radius:3px;background:${hex};border:1px solid #ccc" title="${hex}"></span>`;

  const lines: string[] = [
    `# ${productName}: Brand Guidelines`,
    "",
    "---",
    "",
    "## Overview",
    "",
  ];

  if (strongColorsSummary) {
    lines.push(`**Color direction:** ${strongColorsSummary}`, "", "");
  }

  if (brandStory) {
    lines.push("## Brand story", "", brandStory.trim(), "", "---", "");
  }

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
  lines.push("## Positioning", "", effectivePositioning.trim(), "", "---", "");

  if (positioningAgainstSimilarNames) {
    lines.push(
      "## Positioning against similar brand names",
      "",
      positioningAgainstSimilarNames.trim(),
      "",
      "---",
      ""
    );
  }

  const competitorDimensionsMarkdown = buildCompetitorDimensionsMarkdown(
    competitorDimensions ?? null
  );
  if (competitorDimensionsMarkdown) {
    lines.push(competitorDimensionsMarkdown, "", "---", "");
  }

  if (stylePresetName || stylePresetRationale) {
    lines.push(
      "## Style preset",
      "",
      ...(stylePresetName ? [`**Preset:** ${stylePresetName}`] : []),
      ...(stylePresetRationale
        ? [`**Why this preset:** ${stylePresetRationale}`]
        : []),
      "",
      "---",
      ""
    );
  }

  lines.push(
    "## Color palette",
    "",
    "Use these CSS variables (or equivalent) for light and dark themes.",
    "",
    "### Light theme",
    "",
    "| Token | Swatch | Hex |",
    "|-------|--------|-----|",
    `| \`--bg\` | ${swatch(tokensLight.bg)} | ${tokensLight.bg} |`,
    `| \`--bg-muted\` | ${swatch(tokensLight.bgMuted)} | ${tokensLight.bgMuted} |`,
    `| \`--text\` | ${swatch(tokensLight.text)} | ${tokensLight.text} |`,
    `| \`--text-muted\` | ${swatch(tokensLight.textMuted)} | ${tokensLight.textMuted} |`,
    `| \`--accent\` | ${swatch(tokensLight.accent)} | ${tokensLight.accent} |`,
    `| \`--accent-on\` | ${swatch(tokensLight.accentOn)} | ${tokensLight.accentOn} |`,
    `| \`--accent-muted\` | ${swatch(tokensLight.accentMuted)} | ${tokensLight.accentMuted} |`,
    ...(tokensLight.accent2 != null
      ? [
          `| \`--accent-2\` | ${swatch(tokensLight.accent2)} | ${tokensLight.accent2} |`,
        ]
      : []),
    ...(tokensLight.accent3 != null
      ? [
          `| \`--accent-3\` | ${swatch(tokensLight.accent3)} | ${tokensLight.accent3} |`,
        ]
      : []),
    `| \`--border\` | ${swatch(tokensLight.border)} | ${tokensLight.border} |`,
    "",
    "### Dark theme",
    "",
    "| Token | Swatch | Hex |",
    "|-------|--------|-----|",
    `| \`--bg\` | ${swatch(tokensDark.bg)} | ${tokensDark.bg} |`,
    `| \`--bg-muted\` | ${swatch(tokensDark.bgMuted)} | ${tokensDark.bgMuted} |`,
    `| \`--text\` | ${swatch(tokensDark.text)} | ${tokensDark.text} |`,
    `| \`--text-muted\` | ${swatch(tokensDark.textMuted)} | ${tokensDark.textMuted} |`,
    `| \`--accent\` | ${swatch(tokensDark.accent)} | ${tokensDark.accent} |`,
    `| \`--accent-on\` | ${swatch(tokensDark.accentOn)} | ${tokensDark.accentOn} |`,
    `| \`--accent-muted\` | ${swatch(tokensDark.accentMuted)} | ${tokensDark.accentMuted} |`,
    ...(tokensDark.accent2 != null
      ? [
          `| \`--accent-2\` | ${swatch(tokensDark.accent2)} | ${tokensDark.accent2} |`,
        ]
      : []),
    ...(tokensDark.accent3 != null
      ? [
          `| \`--accent-3\` | ${swatch(tokensDark.accent3)} | ${tokensDark.accent3} |`,
        ]
      : []),
    `| \`--border\` | ${swatch(tokensDark.border)} | ${tokensDark.border} |`,
    "",
    "---",
    "",
    "## Typography",
    "",
    "- **Heading font:** " + headingFont,
    "- **Body font:** " + bodyFont,
    "",
    "---",
    "",
    "## Logo",
    ""
  );
  if (logoSvgDataUrl) {
    lines.push("", `![${productName} logo](${logoSvgDataUrl})`, "");
  } else {
    lines.push("", "No logo in this export. Add one in the brand flow.", "");
  }

  if (sectionsSnapshot && typeof sectionsSnapshot === "object") {
    const s = sectionsSnapshot as Record<string, string>;
    const sectionBlocks: Array<[string, string | undefined]> = [
      ["Cover", s.coverSubtitle],
      ["Brand", s.brandUsageNote],
      ["Color", s.colorUsageGuidance],
      ["Typography", s.typeHierarchyNote],
      ["Spacing", s.spaceScaleNote],
      ["Components", s.componentsPatternsNote],
      ["Icons", s.iconsStyleNote],
      ["Voice", s.voicePrinciplesNote],
      ["Application", s.applicationContextNote],
    ];
    for (const [title, body] of sectionBlocks) {
      if (body?.trim()) {
        lines.push(`## ${title}`, "", body.trim(), "", "---", "");
      }
    }
  }

  lines.push(
    "---",
    "",
    "## Links & CTAs",
    "",
    "- **Links:** Use `--accent` for link color.",
    "- **Primary button:** Background `--accent`, text `--accent-on`. Use for main CTAs. **Muted hover:** use `--accent-muted` for the primary button hover state.",
    "- **Secondary / outline:** Border `--accent`, text `--accent`. Use for secondary actions. **Muted hover:** use `--accent-muted` for border (and optionally background) on hover.",
    "- **Accent tint:** Use a light accent tint for hover on low-emphasis elements (e.g. list rows, table rows, cards) so it stays distinct from the section background. Example: `color-mix(in oklch, var(--accent) 14%, var(--bg-muted))`. Prefer this over accent when the element is not a primary CTA.",
    "",
    "---",
    "",
    "majico.xyz",
    ""
  );

  return lines.join("\n");
}
