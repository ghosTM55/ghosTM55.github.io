import { characterAttributes } from '../character-site-data.js?v=29ac521bad88';
import { createScope, escapeHtml, setPressed, setupHint } from './utils.js?v=9d2c30b9d997';
import { mountParticlePortrait } from './particle-portrait.js?v=f416bbeb33ad';

const radarCenter = 160;
const radarOuterRadius = 108;

const polarPoint = (angleDegrees, radius) => {
  const radians = (angleDegrees - 90) * (Math.PI / 180);

  return {
    x: radarCenter + (Math.cos(radians) * radius),
    y: radarCenter + (Math.sin(radians) * radius)
  };
};

const radarPointString = (points) => points.map(({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

const createRadarGeometry = (attributes = []) => {
  const step = 360 / Math.max(1, attributes.length);
  const baseAngles = attributes.map((_, index) => index * step);
  const gridLevels = [1, 0.8, 0.6, 0.4, 0.2];

  return {
    axisPoints: baseAngles.map((angle) => polarPoint(angle, radarOuterRadius)),
    gridPolygons: gridLevels.map((level) => baseAngles.map((angle) => polarPoint(angle, radarOuterRadius * level))),
    statPolygon: attributes.map((attribute, index) => {
      const normalized = Math.max(0, Math.min(1, (attribute.score ?? 0) / 100));
      return polarPoint(baseAngles[index], radarOuterRadius * normalized);
    }),
    labelPoints: attributes.map(({ id }, i) => ({
      id,
      anchor: ['top', 'right', 'right', 'bottom', 'left', 'left'][i] ?? 'bottom'
    }))
  };
};

export const renderCharacterReadout = () => `
  <article class="character-readout__panel terminal-pane">
    <div class="character-portrait__frame">
      <canvas
        class="character-portrait__canvas"
        data-particle-portrait
        data-particle-src="/assets/portrait.webp?v=ef76605c729f"
        role="img" aria-label="Thomas Yao particle portrait"
      ></canvas>
    </div>
  </article>
`.trim();

const renderSignalLog = (entries = []) => {
  if (!entries.length) {
    return '';
  }

  return `
    <section class="character-detail__signal-log" aria-label="Event log">
      <div class="character-detail__section-label">EVENT LOG</div>
      <ol>
        ${entries.map((entry) => `
          <li class="character-detail__log-event">
            <div class="character-detail__log-head">
              <span class="character-detail__log-stamp">[${escapeHtml(entry.stamp)}]</span>
              <a class="character-detail__log-source" href="${escapeHtml(entry.href)}">${escapeHtml(entry.title)}</a>
              <span class="character-detail__log-status">[OK]</span>
            </div>
            <span class="character-detail__log-message">${escapeHtml(entry.text)}</span>
          </li>
        `.trim()).join('')}
      </ol>
    </section>
  `.trim();
};

const renderProofStack = (proofStack = []) => {
  if (!proofStack.length) {
    return '';
  }

  return `
    <section class="character-detail__proof-stack" aria-label="Traits">
      <div class="character-detail__section-label">TRAITS</div>
      <ul>
        ${proofStack.map((entry) => `<li>${escapeHtml(entry)}</li>`).join('')}
      </ul>
    </section>
  `.trim();
};

export const renderCharacterRadar = (attributes = characterAttributes) => {
  const geometry = createRadarGeometry(attributes);
  return `
  <div class="character-radar__identity">
    <span class="character-radar__identity-name">Thomas Yao</span>
    <span class="character-radar__identity-divider" aria-hidden="true">//</span>
    <span class="character-radar__identity-handle">@ghosTM55</span>
  </div>
  <div class="character-radar__frame terminal-pane">
    <div class="character-radar__frame-tag">Attributes</div>
    <span class="character-radar__hint" data-hint>Select a stat to inspect</span>
    <div class="character-radar__graph">
      <svg class="character-radar__svg" viewBox="0 0 320 320" aria-hidden="true" focusable="false">
        <g class="character-radar__grid">
          ${geometry.gridPolygons.map((polygon, index) => `
            <polygon class="character-radar__grid-level character-radar__grid-level--${index}" points="${radarPointString(polygon)}"></polygon>
          `.trim()).join('')}
          ${geometry.axisPoints.map((point) => `
            <line class="character-radar__axis" x1="${radarCenter}" y1="${radarCenter}" x2="${point.x.toFixed(2)}" y2="${point.y.toFixed(2)}"></line>
          `.trim()).join('')}
        </g>
        <polygon class="character-radar__shape-fill" points="${radarPointString(geometry.statPolygon)}"></polygon>
        <polygon class="character-radar__shape-stroke" points="${radarPointString(geometry.statPolygon)}"></polygon>
        ${geometry.statPolygon.map((point) => `
          <circle class="character-radar__vertex" cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="4.5"></circle>
        `.trim()).join('')}
      </svg>
      ${geometry.labelPoints.map(({ anchor, id }, index) => `
        <button
          class="character-radar__stat character-radar__stat--${escapeHtml(anchor)}${index === 0 ? ' is-active' : ''}"
          type="button"
          data-character-attribute="${escapeHtml(id)}"
          aria-pressed="${index === 0 ? 'true' : 'false'}"
          aria-label="${escapeHtml(attributes[index].label)}, ${escapeHtml(attributes[index].score)} out of 100"
        >
          <span class="character-radar__stat-score">${escapeHtml(String(attributes[index]?.score ?? '--'))}</span>
          <span class="character-radar__stat-label">${escapeHtml(attributes[index]?.label ?? '')}</span>
        </button>
      `.trim()).join('')}
    </div>
  </div>
`.trim();
};

export const renderCharacterDetail = (attribute, previousScore = 0) => `
  <article class="character-detail__panel terminal-pane" data-active-attribute="${escapeHtml(attribute.id)}">
    <h2 class="character-detail__title">${escapeHtml(attribute.label)}</h2>
    <div class="character-detail__meter" aria-hidden="true">
      <span class="character-detail__meter-label">STAT LEVEL</span>
      <div class="character-detail__meter-bar">
        <i style="--start-level: ${Math.max(0, Math.min(100, previousScore))}%; --target-level: ${Math.max(0, Math.min(100, attribute.score))}%;"></i>
      </div>
      <span class="character-detail__meter-value">${escapeHtml(String(attribute.score ?? '--'))}</span>
    </div>
    <p class="character-detail__interpretation">${escapeHtml(attribute.detail)}</p>
    <section class="character-detail__operating-notes" aria-label="Field notes">
      <div class="character-detail__section-label">FIELD NOTES</div>
      <div class="character-detail__note-body">
        <p>
          <span class="character-detail__note-mark character-detail__note-mark--plus">[+]</span>
          <span>${escapeHtml(attribute.bestUse)}</span>
        </p>
        <p>
          <span class="character-detail__note-mark character-detail__note-mark--minus">[-]</span>
          <span>${escapeHtml(attribute.tradeoff)}</span>
        </p>
      </div>
    </section>
    ${renderSignalLog(attribute.signalLog)}
    ${renderProofStack(attribute.proofStack)}
  </article>
`.trim();

export function createAttributeController({
  attributes = characterAttributes,
  radarEl,
  detailEl,
  readoutEl,
  initialId,
  onChange
} = {}) {
  if (!radarEl || !detailEl || !readoutEl || !attributes.length) return null;
  const scope = createScope(radarEl);
  readoutEl.innerHTML = renderCharacterReadout();
  radarEl.innerHTML = renderCharacterRadar(attributes);
  const portrait = readoutEl.querySelector('[data-particle-portrait]');
  scope.add(mountParticlePortrait(portrait, portrait?.dataset.particleSrc));
  const dismissHint = setupHint(radarEl, 'attributes');
  const panel = radarEl.closest?.('[data-slide]');
  let active;

  const select = (id) => {
    const attribute = attributes.find((item) => item.id === id);
    if (!attribute || attribute === active) return active?.id;
    radarEl.querySelectorAll('[data-character-attribute]').forEach((button) => {
      setPressed(button, button.dataset.characterAttribute === id);
    });
    detailEl.innerHTML = renderCharacterDetail(attribute, active?.score);
    detailEl.dataset.activeAttribute = id;
    detailEl.scrollTop = 0;
    active = attribute;
    return id;
  };

  const reveal = () => {
    if (!panel) return;
    const bounds = panel.getBoundingClientRect();
    const detail = detailEl.getBoundingClientRect();
    // A stacked readout may start below the fold. Keep the controls in view too.
    if (detail.top > bounds.top + bounds.height * 0.65) {
      panel.scrollTop += detail.top - bounds.top - bounds.height * 0.55;
    }
  };

  scope.listen(radarEl, 'click', (event) => {
    const button = event.target.closest('[data-character-attribute]');
    if (!button) return;
    dismissHint();
    const id = button.dataset.characterAttribute;
    if (active.id !== id) {
      select(id);
      onChange?.(id);
    }
    reveal();
  });
  select(initialId ?? attributes[0].id);
  if (!active) select(attributes[0].id);

  return { getActiveAttribute: () => active.id, select, reveal, dispose: scope.dispose };
}
