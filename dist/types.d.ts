import type { CompetitorDimensionsSnapshot } from "@majico-xyz/competitors";
export interface ThemeTokensExport {
    bg: string;
    bgMuted: string;
    text: string;
    textMuted: string;
    accent: string;
    accentOn: string;
    accentMuted: string;
    /** Third harmony color (triadic). Present only when palette has 3+ colors. */
    accent2?: string;
    /** Fourth harmony color (tetradic). Present only when palette has 4 colors. */
    accent3?: string;
    border: string;
}
export interface GuidelinesExportParams {
    productName: string;
    brandStory: string | null;
    competitivePositioning: string | null;
    /** Brief / project one-liner used to derive positioning when competitive copy is empty. */
    oneLiner?: string | null;
    tagline?: string | null;
    audience?: string | null;
    nicheIntent?: string | null;
    nicheKeywords?: string[] | null;
    /** Positioning against similar brand names: in-niche conflict, what to do, validated alternative names. */
    positioningAgainstSimilarNames?: string | null;
    strongColorsSummary: string | null;
    tokensLight: ThemeTokensExport;
    tokensDark: ThemeTokensExport;
    headingFont: string;
    bodyFont: string;
    /** If provided, logo is embedded in the markdown (e.g. as data URL). */
    logoSvgDataUrl: string | null;
    stylePresetName?: string | null;
    stylePresetRationale?: string | null;
    brandTones?: string[] | null;
    primaryArchetype?: string | null;
    secondaryArchetype?: string | null;
    archetypeBalance?: number | null;
    topCompetitors?: Array<{
        name: string;
        website?: string;
        description?: string;
    }> | null;
    competitorDimensions?: CompetitorDimensionsSnapshot | null;
    overviewSnapshot?: {
        heroHeadline?: string;
        heroAccentLine?: string;
        heroSupport?: string;
        sidebarNarrative?: string;
        audienceLabel?: string;
        promiseLabel?: string;
        rationale?: string;
    } | null;
    sectionsSnapshot?: Record<string, string> | null;
    /**
     * Layout mode for the HTML export.
     * - `doc`: vertical, print-friendly pages (default).
     * - `slides`: horizontal, presentation-like deck with snap scrolling.
     */
    htmlLayout?: "doc" | "slides";
    /**
     * When true, add safe insets for Studio canvas iframe embedding (`inline=1`).
     * Keeps guideline copy off the card chrome at any canvas zoom.
     */
    canvasEmbed?: boolean;
    /**
     * Active color mode for HTML export preview (`?theme=dark` in guidelines-doc).
     * Defaults to light tokens in CSS when omitted.
     */
    colorMode?: "light" | "dark";
}
