import type { ThemeTokensExport } from "./types.js";
import { cssFontFamilyName } from "./google-fonts-stylesheet.js";

/** Prefer word boundaries; avoid mid-word splits from overflow-wrap: anywhere. */
const PROSE_WRAP =
  "overflow-wrap: break-word; word-wrap: break-word; word-break: normal;";

export function buildCanvasEmbedStyles(): string {
  return `html[data-canvas-embed="1"] body {
  overflow-x: hidden;
  overflow-y: visible;
  height: auto;
  min-height: 100%;
}
html[data-canvas-embed="1"] .book {
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 14px;
  box-sizing: border-box;
  container-type: inline-size;
}
html[data-canvas-embed="1"] .page {
  margin: 0 0 12px;
  min-height: 0;
  height: auto;
  padding: clamp(22px, 4.5vw, 38px);
  grid-template-columns: 1fr;
  align-items: start;
}
html[data-canvas-embed="1"] .page > div {
  min-width: 0;
  overflow: visible;
}
html[data-canvas-embed="1"] .page {
  overflow: visible;
}
html[data-canvas-embed="1"] .rail {
  border-right: 0;
  border-bottom: 1px solid var(--line);
  padding-right: 0;
  padding-bottom: 20px;
  margin-bottom: 8px;
  min-width: 0;
  overflow: visible;
}
html[data-canvas-embed="1"] .rail .tiny {
  margin-top: 14px !important;
}
html[data-canvas-embed="1"] .rail .tiny.dot {
  margin-top: 0 !important;
}
html[data-canvas-embed="1"] .rail .rail-file {
  margin-top: 10px !important;
}
html[data-canvas-embed="1"] .rail-meta {
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  min-width: 0;
}
html[data-canvas-embed="1"] .rail-meta__block {
  min-width: 0;
}
html[data-canvas-embed="1"] .rail-meta__label {
  margin-top: 0 !important;
  letter-spacing: 0.02em;
  text-transform: none;
}
html[data-canvas-embed="1"] .rail .rail-meta__value {
  margin-top: 8px;
  font-size: clamp(16px, 4.2cqi, 28px);
  line-height: 1.22;
  ${PROSE_WRAP}
}
html[data-canvas-embed="1"] .rail .lede {
  margin-top: 10px;
  font-size: clamp(20px, 5.5cqi, 34px);
  line-height: 1.12;
  ${PROSE_WRAP}
}
html[data-canvas-embed="1"] .display {
  font-size: clamp(22px, 11cqi, 44px);
  line-height: 1.08;
  ${PROSE_WRAP}
}
html[data-canvas-embed="1"] .display-accent,
html[data-canvas-embed="1"] .sublede,
html[data-canvas-embed="1"] .panel p {
  ${PROSE_WRAP}
}
html[data-canvas-embed="1"] .display-accent {
  font-size: clamp(18px, 8.5cqi, 32px);
  line-height: 1.14;
  margin-top: 0.45em;
}
html[data-canvas-embed="1"] .sublede {
  margin-top: 1rem;
  font-size: clamp(13px, 3.8cqi, 18px);
  line-height: 1.4;
  max-width: none;
}
html[data-canvas-embed="1"] .page:last-child {
  margin-bottom: 0;
}
html[data-canvas-embed="1"] .num {
  font-size: clamp(34px, 7vw, 58px);
}
html[data-canvas-embed="1"][data-layout="slides"] .book {
  display: block;
  height: auto;
  overflow: visible;
  padding: 14px;
  scroll-padding: 14px;
}
html[data-canvas-embed="1"][data-layout="slides"] body {
  overflow-x: hidden;
  overflow-y: visible;
  height: auto;
}
html[data-canvas-embed="1"][data-layout="slides"] .page {
  flex: none;
  width: 100%;
  height: auto;
  min-height: 0;
  overflow: visible;
  scroll-snap-align: none;
  margin: 0 0 12px;
}`;
}

export function buildDeckStyles(htmlLayout: "doc" | "slides"): string {
  if (htmlLayout !== "slides") return "";
  return `    html, body { min-height: 100%; height: auto; }
    body { overflow-x: auto; overflow-y: visible; }
    .book {
      width: 100%;
      min-height: 100%;
      height: auto;
      max-width: none;
      margin: 0;
      padding: 24px;
      display: flex;
      gap: 18px;
      overflow-x: auto;
      overflow-y: visible;
      scroll-snap-type: x mandatory;
      scroll-padding: 24px;
      -webkit-overflow-scrolling: touch;
    }
    .page {
      flex: 0 0 min(1140px, calc(100vw - 48px));
      min-height: calc(100vh - 48px);
      height: auto;
      margin: 0;
      scroll-snap-align: start;
      scroll-snap-stop: always;
      box-shadow: 0 18px 55px rgba(0, 0, 0, 0.12);
      overflow: visible;
    }
    .page > div { overflow: visible; min-width: 0; }`;
}

/** Marker injected by renderHtmlToPdf so export-only print CSS is not duplicated. */
export const PDF_EXPORT_PRINT_STYLE_MARKER = "majico-pdf-export-print";

/**
 * Print/PDF-only layout: hide scrollbars, drop viewport-locked heights, one .page per sheet.
 * Screen/canvas preview keeps scrollable deck styles; this applies only under @media print.
 */
export function buildPrintLayoutStyles(): string {
  return `/* ${PDF_EXPORT_PRINT_STYLE_MARKER} */
@media print {
  @page { size: A4; margin: 10mm; }
  html, body {
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    overflow: hidden !important;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  html::-webkit-scrollbar,
  body::-webkit-scrollbar,
  .book::-webkit-scrollbar,
  .page::-webkit-scrollbar,
  .page > div::-webkit-scrollbar,
  .rail::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
  }
  .book {
    width: 100%;
    padding: 0;
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    overflow: hidden !important;
    display: block;
    scroll-snap-type: none;
  }
  .page {
    margin-bottom: 8mm;
    overflow: visible !important;
    min-height: 0 !important;
    height: auto !important;
    max-height: none !important;
    flex: none;
    width: 100%;
    box-shadow: none;
    scroll-snap-align: none;
    page-break-inside: avoid;
    page-break-after: always;
  }
  .page:last-child {
    page-break-after: auto;
  }
  .page > div {
    overflow: visible !important;
    max-height: none !important;
  }
  html[data-canvas-embed="1"] body,
  html[data-canvas-embed="1"] .book,
  html[data-canvas-embed="1"] .page,
  html[data-canvas-embed="1"] .page > div,
  html[data-canvas-embed="1"] .rail {
    overflow: visible !important;
    min-height: 0 !important;
    height: auto !important;
    max-height: none !important;
  }
  a { color: inherit; text-decoration: none; }
}`;
}

export function buildHtmlDocumentStyles(options: {
  tokensLight: ThemeTokensExport;
  tokensDark: ThemeTokensExport;
  colorMode?: "light" | "dark";
  headingFont: string;
  bodyFont: string;
  htmlLayout: "doc" | "slides";
  canvasEmbed?: boolean;
}): string {
  const {
    tokensLight,
    tokensDark,
    colorMode = "light",
    headingFont,
    bodyFont,
    htmlLayout,
    canvasEmbed,
  } = options;
  const activeTokens = colorMode === "dark" ? tokensDark : tokensLight;
  const deckStyles = buildDeckStyles(htmlLayout);
  const canvasEmbedStyles = canvasEmbed ? buildCanvasEmbedStyles() : "";
  const codeBg =
    colorMode === "dark" ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.06)";
  const swatchBorder =
    colorMode === "dark" ? "rgba(255, 255, 255, 0.25)" : "rgba(0, 0, 0, 0.25)";
  const headingFamily = cssFontFamilyName(headingFont);
  const bodyFamily = cssFontFamilyName(bodyFont);
  return `:root {
  --paper: ${activeTokens.bg};
  --linen: ${activeTokens.bgMuted};
  --ink: ${activeTokens.text};
  --graphite: ${activeTokens.textMuted};
  --accent: ${activeTokens.accent};
  --accent-on: ${activeTokens.accentOn};
  --line: ${activeTokens.border};
}
* { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: ${bodyFamily}, system-ui, -apple-system, sans-serif;
  line-height: 1.45;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.book {
  width: min(1140px, 95vw);
  margin: 0 auto;
  padding: 24px 0 50px;
  container-type: inline-size;
}
.page {
  border: 1px solid var(--line);
  background: var(--paper);
  min-height: 760px;
  margin: 0 0 18px;
  padding: 38px;
  display: grid;
  grid-template-columns: minmax(0, 240px) minmax(0, 1fr);
  gap: 20px;
  page-break-inside: avoid;
}
.page > div {
  min-width: 0;
  container-type: inline-size;
}
.rail {
  border-right: 1px solid var(--line);
  padding-right: 18px;
  min-width: 0;
  overflow-wrap: break-word;
}
.rail-file {
  margin-top: 10px;
}
.rail-meta {
  margin-top: 30px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  min-width: 0;
}
.rail-meta__block {
  min-width: 0;
}
.rail-meta__label {
  margin: 0;
  letter-spacing: 0.02em;
  text-transform: none;
}
.rail-meta__value {
  margin: 14px 0 0;
  ${PROSE_WRAP}
}
.num {
  margin: 0;
  font-family: ${headingFamily}, "Iowan Old Style", "Times New Roman", serif;
  font-size: 58px;
  line-height: 1;
  letter-spacing: -0.02em;
}
.tiny {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--graphite);
}
.tiny.dot::before {
  content: "•";
  color: var(--accent);
  margin-right: 8px;
  font-size: 16px;
  vertical-align: middle;
}
.display {
  margin: 10px 0 0;
  font-family: ${headingFamily}, "Iowan Old Style", "Times New Roman", serif;
  font-size: clamp(28px, 8cqi, 92px);
  line-height: 1.06;
  letter-spacing: -0.02em;
  ${PROSE_WRAP}
}
.display-accent {
  margin: 0.45em 0 0;
  font-family: ${headingFamily}, "Iowan Old Style", "Times New Roman", serif;
  font-size: clamp(22px, 6.2cqi, 56px);
  line-height: 1.12;
  letter-spacing: -0.015em;
  ${PROSE_WRAP}
}
.display-accent em,
.display em { color: var(--accent); font-style: italic; font-weight: 500; }
.lede {
  margin: 14px 0 0;
  font-family: ${headingFamily}, "Iowan Old Style", "Times New Roman", serif;
  font-size: 34px;
  line-height: 1.12;
  ${PROSE_WRAP}
}
.sublede {
  margin: 16px 0 0;
  font-size: 22px;
  line-height: 1.35;
  color: var(--graphite);
  max-width: 68ch;
  ${PROSE_WRAP}
}
.grid { display: grid; gap: 12px; }
.grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.panel {
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--paper) 88%, var(--linen) 12%);
  padding: 14px;
  min-height: 120px;
}
.panel h4 {
  margin: 0 0 8px;
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--graphite);
  font-weight: 600;
}
.panel p { margin: 0; font-size: 16px; ${PROSE_WRAP} }
.panel ul { margin: 0; padding-left: 18px; }
.panel li { margin: 6px 0; font-size: 15px; }
.tone-list { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.tone-chip {
  border: 1px solid color-mix(in srgb, var(--accent) 40%, var(--line));
  background: color-mix(in srgb, var(--accent) 11%, var(--paper));
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 12px;
  color: var(--ink);
}
.competitor-dimensions-grid .competitor-dimension { grid-column: 1 / -1; }
.competitor-dimension table.competitor-matrix { margin-top: 12px; }
.competitor-dimension table.competitor-matrix td { font-size: 13px; }
table { width: 100%; border-collapse: collapse; }
th, td {
  border: 1px solid var(--line);
  text-align: left;
  vertical-align: top;
  padding: 8px;
  font-size: 14px;
}
th {
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--graphite);
  font-weight: 600;
}
.swatch {
  display: inline-block;
  width: 1.1rem;
  height: 0.9rem;
  border: 1px solid ${swatchBorder};
  border-radius: 2px;
  margin-right: 0.35rem;
  vertical-align: text-bottom;
}
.logo { display: block; max-width: 190px; max-height: 110px; margin-top: 8px; }
.btn-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
.btn {
  border: 1px solid var(--line);
  padding: 10px 13px;
  font-size: 17px;
  font-family: ${headingFamily}, "Iowan Old Style", "Times New Roman", serif;
  background: var(--paper);
  color: var(--ink);
}
.btn.primary { background: var(--ink); color: var(--paper); }
.btn.accent {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--accent-on);
}
.foot {
  border-top: 1px solid var(--line);
  margin-top: 14px;
  padding-top: 14px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--graphite);
}
.muted { color: var(--graphite); }
code { background: ${codeBg}; padding: 0.1rem 0.25rem; border-radius: 3px; }
@media (max-width: 980px) {
  .page { grid-template-columns: 1fr; min-height: auto; }
  .rail { border-right: 0; border-bottom: 1px solid var(--line); padding-bottom: 12px; }
  .grid-2, .grid-3 { grid-template-columns: 1fr; }
}
${deckStyles}
${canvasEmbedStyles}
${buildPrintLayoutStyles()}`;
}
