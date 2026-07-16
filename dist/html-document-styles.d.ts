import type { ThemeTokensExport } from "./types.js";
export declare function buildCanvasEmbedStyles(): string;
export declare function buildDeckStyles(htmlLayout: "doc" | "slides"): string;
/** Marker injected by renderHtmlToPdf so export-only print CSS is not duplicated. */
export declare const PDF_EXPORT_PRINT_STYLE_MARKER = "majico-pdf-export-print";
/**
 * Print/PDF-only layout: hide scrollbars, drop viewport-locked heights, one .page per sheet.
 * Screen/canvas preview keeps scrollable deck styles; this applies only under @media print.
 */
export declare function buildPrintLayoutStyles(): string;
export declare function buildHtmlDocumentStyles(options: {
    tokensLight: ThemeTokensExport;
    tokensDark: ThemeTokensExport;
    colorMode?: "light" | "dark";
    headingFont: string;
    bodyFont: string;
    htmlLayout: "doc" | "slides";
    canvasEmbed?: boolean;
}): string;
