import { slideDefinitions } from '../character-site-data.js?v=29ac521bad88';
import { createScope, escapeHtml } from './utils.js?v=9d2c30b9d997';

export const renderSlideTabs = (slides = []) => slides.map((slide, index) => `
  <button
    class="slide-tab${index === 0 ? ' is-active' : ''}"
    type="button"
    role="tab"
    id="tab-${escapeHtml(slide.id)}"
    data-slide-tab="${escapeHtml(slide.id)}"
    aria-controls="panel-${escapeHtml(slide.id)}"
    aria-selected="${index === 0}"
    tabindex="${index === 0 ? '0' : '-1'}"
  >
    <i class="slide-tab__icon ${escapeHtml(slide.iconClass ?? 'fas fa-circle')}" aria-hidden="true"></i>
    <strong>${escapeHtml(slide.label)}</strong>
  </button>
`.trim()).join('');

export const renderSlideIndicator = (slide) => `
  <span class="slide-indicator__label">Active Console</span>
  <strong>${escapeHtml(slide.label)}</strong>
`.trim();

export function createSlideController({
  slides = slideDefinitions,
  stageEl,
  indicatorEl,
  tabsEl,
  initialSlide = slides[0]?.id,
  onChange
} = {}) {
  if (!stageEl || !indicatorEl || !tabsEl || !slides.length) return null;
  const scope = createScope(stageEl);
  const view = stageEl.ownerDocument?.defaultView;
  tabsEl.innerHTML = renderSlideTabs(slides);
  const tabs = Array.from(tabsEl.querySelectorAll('[data-slide-tab]'));
  const panels = Array.from(stageEl.querySelectorAll('[data-slide]'));
  let activeIndex = -1;
  let pulseTimer;

  const getActiveSlide = () => slides[activeIndex]?.id;
  const endPulse = () => {
    view?.clearTimeout(pulseTimer);
    stageEl.classList.remove('is-crt-pulsing');
  };
  scope.add(endPulse);

  const goTo = (id, { focus = false, notify = true } = {}) => {
    const index = slides.findIndex((slide) => slide.id === id);
    if (index < 0 || index === activeIndex) return getActiveSlide();
    const previous = activeIndex;
    activeIndex = index;
    stageEl.dataset.direction = index > previous ? 'forward' : 'backward';
    stageEl.dataset.activeSlide = id;
    indicatorEl.innerHTML = renderSlideIndicator(slides[index]);
    tabs.forEach((tab, i) => {
      tab.tabIndex = i === index ? 0 : -1;
      tab.classList.toggle('is-active', i === index);
      tab.setAttribute('aria-selected', String(i === index));
    });
    if (focus) tabs[index]?.focus({ preventScroll: true });
    panels.forEach((panel, i) => {
      panel.inert = i !== index;
      panel.dataset.position = i < index ? 'before' : i > index ? 'after' : 'active';
    });

    if (previous >= 0 && view && !view.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      endPulse();
      stageEl.classList.add('is-crt-pulsing');
      pulseTimer = view.setTimeout(endPulse, 220);
    }
    if (notify) onChange?.(id);
    return id;
  };

  scope.listen(tabsEl, 'click', (event) => {
    const tab = event.target.closest('[data-slide-tab]');
    if (tab) goTo(tab.dataset.slideTab, { focus: true });
  });
  scope.listen(tabsEl, 'keydown', (event) => {
    const next = {
      ArrowRight: (activeIndex + 1) % slides.length,
      ArrowLeft: (activeIndex + slides.length - 1) % slides.length,
      Home: 0,
      End: slides.length - 1
    }[event.key];
    if (!Number.isInteger(next) || event.altKey || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    goTo(slides[next].id, { focus: true });
  });
  goTo(initialSlide, { notify: false });
  if (activeIndex < 0) goTo(slides[0].id, { notify: false });

  return {
    getActiveSlide,
    goTo,
    next: () => goTo(slides[activeIndex + 1]?.id),
    back: () => goTo(slides[activeIndex - 1]?.id),
    dispose: scope.dispose
  };
}
