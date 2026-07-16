import { UI_UX_HANDOFF_WORKFLOW_STEPS } from "@majico-xyz/agent-handoff";
import type { GuidelinesExportParams } from "./types.js";

export function buildLLMPrompt(params: GuidelinesExportParams): string {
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
    stylePresetName,
    stylePresetRationale,
  } = params;

  const sections: string[] = [
    "Use the following brand guidelines when implementing UI, copy, or design for this product. Apply these tokens and voice consistently.",
    "",
    `**Product:** ${productName}`,
  ];

  if (strongColorsSummary) {
    sections.push(`**Color direction:** ${strongColorsSummary}`);
  }
  sections.push("");

  if (brandStory) {
    sections.push("**Brand story:**", brandStory.trim(), "");
  }

  if (competitivePositioning) {
    sections.push("**Positioning:**", competitivePositioning.trim(), "");
  }

  if (positioningAgainstSimilarNames) {
    sections.push(
      "**Positioning against similar brand names:**",
      positioningAgainstSimilarNames.trim(),
      ""
    );
  }
  if (stylePresetName || stylePresetRationale) {
    sections.push(
      "**Style preset:**",
      ...(stylePresetName ? [stylePresetName] : []),
      ...(stylePresetRationale ? [stylePresetRationale] : []),
      ""
    );
  }

  sections.push(
    "**Design tokens (CSS variables). Use exactly these values.**",
    "",
    "Light theme:",
    `  --bg: ${tokensLight.bg};`,
    `  --bg-muted: ${tokensLight.bgMuted};`,
    `  --text: ${tokensLight.text};`,
    `  --text-muted: ${tokensLight.textMuted};`,
    `  --accent: ${tokensLight.accent};`,
    `  --accent-on: ${tokensLight.accentOn};`,
    `  --accent-muted: ${tokensLight.accentMuted};`,
    ...(tokensLight.accent2 != null
      ? [`  --accent-2: ${tokensLight.accent2};`]
      : []),
    ...(tokensLight.accent3 != null
      ? [`  --accent-3: ${tokensLight.accent3};`]
      : []),
    `  --border: ${tokensLight.border};`,
    "",
    "Dark theme:",
    `  --bg: ${tokensDark.bg};`,
    `  --bg-muted: ${tokensDark.bgMuted};`,
    `  --text: ${tokensDark.text};`,
    `  --text-muted: ${tokensDark.textMuted};`,
    `  --accent: ${tokensDark.accent};`,
    `  --accent-on: ${tokensDark.accentOn};`,
    `  --accent-muted: ${tokensDark.accentMuted};`,
    ...(tokensDark.accent2 != null
      ? [`  --accent-2: ${tokensDark.accent2};`]
      : []),
    ...(tokensDark.accent3 != null
      ? [`  --accent-3: ${tokensDark.accent3};`]
      : []),
    `  --border: ${tokensDark.border};`,
    "",
    "Typography:",
    `  --font-heading: ${headingFont};`,
    `  --font-body: ${bodyFont};`,
    "",
    "Use --accent for links and primary buttons (with --accent-on for button text). Muted hover: use --accent-muted for primary/secondary button hover. Accent tint: use color-mix(in oklch, var(--accent) 14%, var(--bg-muted)) for rows/cards so hover is distinct from background. Keep copy and tone aligned with the brand story above.",
    "",
    "**Agent UI workflow (Majico-curated Cursor skills):**",
    ...UI_UX_HANDOFF_WORKFLOW_STEPS.map(
      (step, index) => `${index + 1}. ${step.replace(/\*\*/g, "")}`
    ),
    "",
    "Load skills when available: majico-branding-sync, brainstorming, figma-use, figma-generate-design, verification-before-completion."
  );

  return sections.join("\n");
}
