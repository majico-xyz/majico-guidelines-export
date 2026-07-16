import type { GuidelinesExportParams } from "./types.js";
import { escapeHtml } from "./utils.js";
import { buildHtmlDocumentContext } from "./html-document-context.js";
import { buildHtmlDocumentStyles } from "./html-document-styles.js";
import { buildGoogleFontsStylesheetHref } from "./google-fonts-stylesheet.js";
import { renderHtmlOverviewSections } from "./html-document-sections-overview.js";
import { renderHtmlSystemSections } from "./html-document-sections-system.js";

/**
 * Returns a print-friendly standalone HTML document of the brand guidelines.
 */
export function buildGuidelinesHtmlDocument(
  params: GuidelinesExportParams
): string {
  const ctx = buildHtmlDocumentContext(params);
  const canvasEmbed = params.canvasEmbed === true;
  const colorMode = params.colorMode === "dark" ? "dark" : "light";
  const styles = buildHtmlDocumentStyles({
    tokensLight: ctx.tokensLight,
    tokensDark: ctx.tokensDark,
    colorMode,
    headingFont: ctx.headingFont,
    bodyFont: ctx.bodyFont,
    htmlLayout: ctx.htmlLayout,
    canvasEmbed,
  });
  const canvasEmbedAttr = canvasEmbed ? ' data-canvas-embed="1"' : "";
  const colorModeAttr = ` data-color-mode="${colorMode}"`;
  const googleFontsHref = buildGoogleFontsStylesheetHref(
    ctx.headingFont,
    ctx.bodyFont
  );
  const googleFontsHead = googleFontsHref
    ? `  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="${escapeHtml(googleFontsHref)}" />
`
    : "";

  return `<!doctype html>
<html lang="en" data-layout="${escapeHtml(ctx.htmlLayout)}"${canvasEmbedAttr}${colorModeAttr}>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(ctx.productName)} Brand Guidelines</title>
${googleFontsHead}  <style>
${styles}
  </style>
</head>
<body>
  <main class="book">
${renderHtmlOverviewSections(ctx)}
${renderHtmlSystemSections(ctx)}
  </main>
</body>
</html>`;
}
