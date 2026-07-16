import type { HtmlDocumentContext } from "./html-document-context.js";
import { escapeHtml } from "./utils.js";

export function renderHtmlOverviewSections(ctx: HtmlDocumentContext): string {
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
    toneSentence,
    positioningLine,
  } = ctx;
  return `    <section class="page">
      <aside class="rail">
        <p class="tiny dot">Brand & Design System</p>
        <p class="tiny rail-file">File · ${escapeHtml(productName)}/brand.v1</p>
        <div class="rail-meta">
          <div class="rail-meta__block">
            <p class="tiny rail-meta__label">For</p>
            <p class="lede rail-meta__value">${escapeHtml(audienceLabel)}</p>
          </div>
          <div class="rail-meta__block">
            <p class="tiny rail-meta__label">Promise</p>
            <p class="lede rail-meta__value">${escapeHtml(promiseLabel)}</p>
          </div>
        </div>
      </aside>
      <div>
        <h1 class="display">${escapeHtml(heroHeadline)}</h1>
        <p class="display-accent"><em>${escapeHtml(heroAccentLine)}</em></p>
        <p class="sublede">${escapeHtml(heroSupport)}</p>
        <div class="grid grid-2" style="margin-top:16px;">
          <article class="panel" data-majico-section="brand_story">
            <h4>Brand story</h4>
            <p>${escapeHtml((brandStory || "Add a brand story in workflow results to enrich this section.").trim())}</p>
          </article>
          <article class="panel" data-majico-section="competitive_positioning">
            <h4>Positioning</h4>
            <p>${escapeHtml((competitivePositioning || "Add competitive positioning to define your wedge.").trim())}</p>
          </article>
        </div>
        <div class="foot">
          <span class="tiny dot">Archetypes</span>
          <span>${escapeHtml(archetypeBalanceSummary)}</span>
          ${
            strongColorsSummary
              ? `<span class="tiny dot">Color direction</span><span>${escapeHtml(strongColorsSummary)}</span>`
              : ""
          }
        </div>
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">01</p>
        <p class="tiny">Workflow fit</p>
        <p class="lede">Story, competitors, and copy in one flow.</p>
        <p class="sublede">${escapeHtml(sidebarNarrative)}</p>
      </aside>
      <div class="grid grid-2">
        <article class="panel" data-majico-section="positioning_against_similar_names">
          <h4>Positioning against similar names</h4>
          <p>${escapeHtml((positioningAgainstSimilarNames || "Add similar-name positioning in workflow for conflict-proof messaging.").trim())}</p>
        </article>
        <article class="panel">
          <h4>Copy guardrail</h4>
          <p>${escapeHtml(positioningLine)}</p>
        </article>
        <div class="grid grid-3" style="grid-column:1 / -1;">
          ${competitorCards}
        </div>
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">01b</p>
        <p class="tiny">Competitor matrices</p>
        <p class="lede">GTM, branding, design, development.</p>
        <p class="sublede">Top competitors and comparison matrices per workflow dimension.</p>
      </aside>
      <div class="grid grid-2 competitor-dimensions-grid">
        ${competitorDimensionPanels}
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">02</p>
        <p class="tiny">Color scheme</p>
        <p class="lede">Token-first palette for product and marketing.</p>
        <p class="sublede">One accent hierarchy, neutral structure, consistent contrast.</p>
      </aside>
      <div class="grid grid-2">
        <article class="panel">
          <h4>Light theme tokens</h4>
          <table>
            <thead><tr><th>Token</th><th>Hex</th><th>Use</th></tr></thead>
            <tbody>${renderTokenRows(tokensLight)}</tbody>
          </table>
        </article>
        <article class="panel">
          <h4>Dark theme tokens</h4>
          <table>
            <thead><tr><th>Token</th><th>Hex</th><th>Use</th></tr></thead>
            <tbody>${renderTokenRows(tokensDark)}</tbody>
          </table>
        </article>
        <article class="panel" style="grid-column:1 / -1;">
          <h4>Color rules</h4>
          <p>Primary action uses <code>--accent</code> + <code>--accent-on</code>. Secondary action uses accent stroke/text with muted hover. Keep links and key highlights in one accent cluster.</p>
        </article>
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">03</p>
        <p class="tiny">Typography + logo</p>
        <p class="lede">Type system and mark behavior.</p>
        <p class="sublede">Headings carry signal, body carries clarity, logo carries recognition.</p>
      </aside>
      <div class="grid grid-2">
        <article class="panel">
          <h4>Typography</h4>
          <table>
            <thead><tr><th>Role</th><th>Font</th><th>Rule</th></tr></thead>
            <tbody>
              <tr><td>Headings</td><td>${escapeHtml(headingFont)}</td><td>Use for H1-H3 and key labels.</td></tr>
              <tr><td>Body</td><td>${escapeHtml(bodyFont)}</td><td>Use for paragraphs and support copy.</td></tr>
              <tr><td>Spec/coding</td><td>Consolas / monospace</td><td>Use for token names and snippets.</td></tr>
            </tbody>
          </table>
        </article>
        <article class="panel">
          <h4>Logo</h4>
          ${
            logoSvgDataUrl
              ? `<img class="logo" src="${logoSvgDataUrl}" alt="${escapeHtml(productName)} logo" /><p class="muted" style="margin-top:8px;">Preserve mark geometry, spacing, and monochrome fallback.</p>`
              : "<p>No logo is selected yet. Once logo output is approved, it appears here automatically.</p>"
          }
        </article>
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">04</p>
        <p class="tiny">Copy system</p>
        <p class="lede">Voice, CTA, and implementation copy.</p>
        <p class="sublede">Warm, specific, founder-direct. No fluff.</p>
      </aside>
      <div class="grid grid-2">
        <article class="panel">
          <h4>Voice stack</h4>
          <p>${escapeHtml(toneSentence)}</p>
          ${
            normalizedTones.length > 0
              ? `<div class="tone-list">${normalizedTones
                  .map(
                    (tone) =>
                      `<span class="tone-chip">${escapeHtml(tone)}</span>`
                  )
                  .join("")}</div>`
              : `<p class="muted" style="margin-top:8px;">No tone labels captured yet.</p>`
          }
        </article>
        <article class="panel">
          <h4>CTA direction</h4>
          <div class="btn-row">
            <button class="btn primary" type="button">Get my brand kit →</button>
            <button class="btn accent" type="button">Start this plan</button>
            <button class="btn" type="button">See examples</button>
          </div>
        </article>
        <article class="panel" style="grid-column:1 / -1;">
          <h4>Copy samples</h4>
          <p><strong>Headline:</strong> ${escapeHtml(heroHeadline)}</p>
          <p style="margin-top:8px;"><strong>Accent line:</strong> ${escapeHtml(heroAccentLine)}</p>
          <p style="margin-top:8px;"><strong>Support:</strong> ${escapeHtml(heroSupport)}</p>
          <p style="margin-top:8px;"><strong>Narrative:</strong> ${escapeHtml(sidebarNarrative)}</p>
          <p style="margin-top:8px;"><strong>Positioning line:</strong> ${escapeHtml(positioningLine)}</p>
        </article>
        ${
          stylePresetName || stylePresetRationale
            ? `<article class="panel" style="grid-column:1 / -1;">
              <h4>Style preset</h4>
              ${
                stylePresetName
                  ? `<p><strong>Preset:</strong> ${escapeHtml(stylePresetName)}</p>`
                  : ""
              }
              ${
                stylePresetRationale
                  ? `<p style="margin-top:8px;"><strong>Rationale:</strong> ${escapeHtml(stylePresetRationale)}</p>`
                  : ""
              }
            </article>`
            : ""
        }
      </div>
      <div class="foot">
        <span class="tiny dot">${escapeHtml(productName)}</span>
        <span class="tiny">Type · ${escapeHtml(headingFont)} / ${escapeHtml(bodyFont)}</span>
      </div>
    </section>`;
}
