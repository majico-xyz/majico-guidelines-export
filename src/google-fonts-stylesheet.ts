/** Google Font families to load for guidelines HTML export (excludes system-ui). */
export function googleFontFamiliesToLoad(
  headingFont: string,
  bodyFont: string
): string[] {
  const families = [headingFont, bodyFont]
    .map((f) => f?.trim())
    .filter((f): f is string => !!f && f !== "system-ui");
  return [...new Set(families)];
}

/** Combined Google Fonts CSS2 URL for heading + body families, or null when system-ui only. */
export function buildGoogleFontsStylesheetHref(
  headingFont: string,
  bodyFont: string
): string | null {
  const unique = googleFontFamiliesToLoad(headingFont, bodyFont);
  if (unique.length === 0) return null;
  const familyParams = unique
    .map(
      (f) =>
        `family=${encodeURIComponent(f).replace(/%20/g, "+")}:wght@400;500;600;700`
    )
    .join("&");
  return `https://fonts.googleapis.com/css2?${familyParams}&display=swap`;
}

/** CSS font-family token with quotes for multi-word Google Font names. */
export function cssFontFamilyName(font: string): string {
  const trimmed = font.trim();
  if (!trimmed || trimmed === "system-ui") return "system-ui";
  if (
    /^(sans-serif|serif|monospace|ui-sans-serif|ui-serif|ui-monospace|-apple-system)$/i.test(
      trimmed
    )
  ) {
    return trimmed;
  }
  return `"${trimmed.replace(/"/g, '\\"')}"`;
}
