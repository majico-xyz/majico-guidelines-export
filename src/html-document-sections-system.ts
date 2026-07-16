import type { HtmlDocumentContext } from "./html-document-context.js";
import { escapeHtml } from "./utils.js";

export function renderHtmlSystemSections(ctx: HtmlDocumentContext): string {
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
    heroHeadline,
    heroAccentLine,
    heroSupport,
    sidebarNarrative,
    audienceLabel,
    promiseLabel,
    toneSentence,
    positioningLine,
    sectionsSnapshot,
  } = ctx;
  return `    <section class="page">
      <aside class="rail">
        <p class="num">05</p>
        <p class="tiny">Logo system</p>
        <p class="lede">One mark, clear rules.</p>
        <p class="sublede">Consistency builds trust faster than novelty tweaks.</p>
      </aside>
      <div class="grid grid-2">
        <article class="panel">
          <h4>Primary usage</h4>
          <ul>
            <li>Use the core wordmark for default brand surfaces.</li>
            <li>Use monochrome mark on dense or low-contrast backgrounds.</li>
            <li>Reserve accent treatments for emphasis moments only.</li>
          </ul>
        </article>
        <article class="panel">
          <h4>Clear space + scale</h4>
          <ul>
            <li>Keep clear space equal to cap-height of the mark.</li>
            <li>Wordmark minimum: 64px digital, 14mm print.</li>
            <li>Sigil minimum: 24px digital, 6mm print.</li>
          </ul>
        </article>
        <article class="panel" style="grid-column:1 / -1;">
          <h4>Misuse to avoid</h4>
          <ul>
            <li>No stretch, skew, rotation, or drop shadows.</li>
            <li>No color substitutions outside approved token system.</li>
            <li>No decorative gradients or effects on core logo.</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">06</p>
        <p class="tiny">Component patterns</p>
        <p class="lede">Reusable UI blocks.</p>
        <p class="sublede">Build interfaces from token-bound components, not ad-hoc styles.</p>
      </aside>
      <div class="grid grid-3">
        <article class="panel">
          <h4>Buttons</h4>
          <p>Primary = accent fill. Secondary = accent stroke. Keep one dominant CTA per cluster.</p>
        </article>
        <article class="panel">
          <h4>Inputs</h4>
          <p>Use neutral surfaces and clear border states. Focus uses accent edge, never heavy glow.</p>
        </article>
        <article class="panel">
          <h4>Cards + nav</h4>
          <p>Card surfaces use muted background. Active nav state uses accent text and subtle tint.</p>
        </article>
        <article class="panel" style="grid-column:1 / -1;">
          <h4>System rule</h4>
          <p>If a new component needs extra colors or spacing rules, update tokens first, then component styles.</p>
        </article>
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">07</p>
        <p class="tiny">Layout templates</p>
        <p class="lede">Page structures by intent.</p>
        <p class="sublede">Choose a layout based on decision goal, not visual preference.</p>
      </aside>
      <div class="grid grid-2">
        <article class="panel">
          <h4>Landing page</h4>
          <p>Hero + proof + CTA rail. Lead with one concrete promise and one measurable proof point.</p>
        </article>
        <article class="panel">
          <h4>App dashboard</h4>
          <p>Summary stats, action queue, confidence cues. Prioritize decision speed over visual density.</p>
        </article>
        <article class="panel">
          <h4>Pricing</h4>
          <p>Tier cards + comparison matrix + focused CTA. Most-popular treatment uses accent, not extra colors.</p>
        </article>
        <article class="panel">
          <h4>Docs / guidelines</h4>
          <p>Narrative left, implementation right. Keep token references near examples for zero-guess handoff.</p>
        </article>
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">08</p>
        <p class="tiny">Voice do / don't</p>
        <p class="lede">${escapeHtml(sectionsSnapshot?.voiceTitle || "Say it like an operator.")}</p>
        <p class="sublede">${escapeHtml(sectionsSnapshot?.voiceSubtitle || "Copy should help founders decide, not impress a committee.")}</p>
      </aside>
      <div class="grid grid-2">
        <article class="panel">
          <h4>Do</h4>
          <ul>
            <li>${escapeHtml(sectionsSnapshot?.voiceDoExample || "Lead with one concrete claim and one proof point.")}</li>
            <li>"Ship a clean brand system in one focused session."</li>
            <li>"Use one claim, one proof, one action."</li>
          </ul>
        </article>
        <article class="panel">
          <h4>Don't</h4>
          <ul>
            <li>${escapeHtml(sectionsSnapshot?.voiceDontExample || "Avoid abstract claims without operational proof.")}</li>
            <li>"Leverage cutting-edge orchestration."</li>
            <li>"Stack abstract claims with no operational proof."</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">09</p>
        <p class="tiny">Competitive differentiation</p>
        <p class="lede">Where this brand wins.</p>
        <p class="sublede">Clear wedge beats broad category language.</p>
      </aside>
      <div class="grid grid-2">
        <article class="panel">
          <h4>Category default</h4>
          <p>Generic AI-finance and design language creates sameness and weak recall.</p>
        </article>
        <article class="panel">
          <h4>Your wedge</h4>
          <p>${escapeHtml(positioningLine)}</p>
        </article>
        <article class="panel" style="grid-column:1 / -1;">
          <h4>Proof angle</h4>
          <p>Anchor messaging in speed-to-decision and implementation clarity, not feature breadth.</p>
        </article>
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">10</p>
        <p class="tiny">Accessibility</p>
        <p class="lede">Readable by default.</p>
        <p class="sublede">Accessibility is a baseline requirement, not a polish task.</p>
      </aside>
      <div class="grid grid-2">
        <article class="panel">
          <h4>Contrast checks</h4>
          <ul>
            <li>Body text minimum AA on all surfaces.</li>
            <li>Accent text only on validated accent backgrounds.</li>
            <li>Muted text for support copy, never primary claims.</li>
          </ul>
        </article>
        <article class="panel">
          <h4>Interaction checks</h4>
          <ul>
            <li>Visible focus state on all interactive elements.</li>
            <li>Keyboard-accessible controls and navigation.</li>
            <li>Touch targets remain usable on mobile sizes.</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">11</p>
        <p class="tiny">Motion</p>
        <p class="lede">Microinteraction rules.</p>
        <p class="sublede">Motion should confirm intent, not distract from content.</p>
      </aside>
      <div class="grid grid-2">
        <article class="panel">
          <h4>Timing</h4>
          <p>120-220ms for hover/focus transitions. Keep entry animations restrained and purposeful.</p>
        </article>
        <article class="panel">
          <h4>Reduced motion</h4>
          <p>Respect user preferences. Replace non-essential animation with instant state changes.</p>
        </article>
        <article class="panel" style="grid-column:1 / -1;">
          <h4>Easing</h4>
          <p>Use smooth deceleration for UI feedback. Avoid elastic or playful curves in core product flows.</p>
        </article>
      </div>
    </section>

    <section class="page">
      <aside class="rail">
        <p class="num">12</p>
        <p class="tiny">Implementation handoff</p>
        <p class="lede">Ship checklist.</p>
        <p class="sublede">Map decisions into code without reinterpreting the system.</p>
      </aside>
      <div class="grid grid-2">
        <article class="panel">
          <h4>Token mapping</h4>
          <ul>
            <li>Map brand tokens to app CSS variables directly.</li>
            <li>Do not rename core roles unless system-wide migration is intentional.</li>
            <li>Keep light and dark themes structurally parallel.</li>
          </ul>
        </article>
        <article class="panel">
          <h4>QA checklist</h4>
          <ul>
            <li>Color contrast pass complete.</li>
            <li>Typography roles consistent across surfaces.</li>
            <li>Primary CTA hierarchy visually stable.</li>
          </ul>
        </article>
        <article class="panel" style="grid-column:1 / -1;">
          <h4>Final pass</h4>
          <p>If any element feels "off-brand", resolve via tokens or copy system rules first before custom one-off styling.</p>
        </article>
      </div>
    </section>`;
}
