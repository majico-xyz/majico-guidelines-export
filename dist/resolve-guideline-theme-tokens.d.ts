import type { PaletteTokens } from "@majico-xyz/palette";
import type { ThemeTokensExport } from "./types.js";
export declare const DEFAULT_LIGHT: ThemeTokensExport;
export declare const DEFAULT_DARK: ThemeTokensExport;
export declare function relativeLuminance(hex: string): number | null;
/** True when a dark-theme background is present and visibly darker than light bg. */
export declare function isUsableDarkBackground(darkBg: string | undefined, lightBg: string | undefined): boolean;
type SnapshotPaletteSource = {
    palettes?: Array<{
        palette?: PaletteTokens;
    }>;
    suggestedVariations?: Array<{
        palette?: PaletteTokens;
    }>;
};
export type GuidelinePaletteInput = PaletteTokens | {
    light?: Record<string, string>;
    dark?: Record<string, string>;
};
export declare function resolveGuidelineThemeTokens(options: {
    paletteTokens: GuidelinePaletteInput | null;
    snapshot?: SnapshotPaletteSource | null;
}): {
    tokensLight: ThemeTokensExport;
    tokensDark: ThemeTokensExport;
};
export {};
