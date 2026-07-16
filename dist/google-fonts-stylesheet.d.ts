/** Google Font families to load for guidelines HTML export (excludes system-ui). */
export declare function googleFontFamiliesToLoad(headingFont: string, bodyFont: string): string[];
/** Combined Google Fonts CSS2 URL for heading + body families, or null when system-ui only. */
export declare function buildGoogleFontsStylesheetHref(headingFont: string, bodyFont: string): string | null;
/** CSS font-family token with quotes for multi-word Google Font names. */
export declare function cssFontFamilyName(font: string): string;
