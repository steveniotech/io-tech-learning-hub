'use strict';
/**
 * Arcadia Design System — Reusable UI Helpers (v1.0)
 * Lightweight, zero-dependency DOM builders compatible with strict CSP ('self').
 */
(function (root) {
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /**
   * Switches the Arcadia environmental location theme without reloading.
   * Supported: 'academy' | 'guild' | 'shop' | 'workshop' | 'dungeon' | 'gallery'
   */
  function applyTheme(themeName, target) {
    const elTarget = target || document.documentElement;
    const allowed = ['academy', 'guild', 'shop', 'workshop', 'dungeon', 'gallery'];
    const safe = allowed.includes(themeName) ? themeName : 'academy';
    elTarget.setAttribute('data-arcadia-theme', safe);
    return safe;
  }

  /**
   * Builds a classic RPG Mentor Dialogue Box with illustrated portrait & optional buttons.
   */
  function createDialogueBox({
    speaker = 'Academy Guide',
    role = 'Mentor',
    portraitSrc = './assets/academy-guide-portrait.jpg',
    portraitAlt = '',
    text = '',
    variant = 'navy', // 'navy' | 'parchment'
    compact = false,
    choices = []
  } = {}) {
    const classes = ['arc-dialogue'];
    if (variant === 'parchment') classes.push('arc-dialogue--parchment');
    if (compact) classes.push('arc-dialogue--compact');

    const box = el('section', classes.join(' '));
    box.setAttribute('aria-label', speaker + ' message');

    const portraitWrap = el('div', 'arc-dialogue__portrait');
    const img = document.createElement('img');
    img.src = portraitSrc;
    img.alt = portraitAlt || speaker;
    img.decoding = 'async';
    portraitWrap.append(img);

    const body = el('div', 'arc-dialogue__body');
    const header = el('div', 'arc-dialogue__header');
    header.append(el('span', 'arc-dialogue__speaker', speaker));
    if (role) header.append(el('span', 'arc-dialogue__role', role));
    body.append(header, el('p', 'arc-dialogue__text', text));

    if (choices.length > 0) {
      const row = el('div', 'arc-dialogue__choices');
      choices.forEach((choice) => {
        const btn = el('button', 'arc-btn ' + (choice.style || 'arc-btn--gold'), choice.label);
        btn.type = 'button';
        if (typeof choice.onClick === 'function') btn.addEventListener('click', choice.onClick);
        row.append(btn);
      });
      body.append(row);
    }

    box.append(portraitWrap, body);
    return box;
  }

  /**
   * Builds an accessible RPG progress bar with explicit numeric text label.
   */
  function createProgressBar({ label = 'Lesson Progress', current = 0, total = 5, emerald = false } = {}) {
    const safeTotal = Math.max(1, Number(total) || 1);
    const safeCurrent = Math.max(0, Math.min(safeTotal, Number(current) || 0));
    const pct = Math.round((safeCurrent / safeTotal) * 100);

    const wrap = el('div', 'arc-progress');
    const meta = el('div', 'arc-progress__meta');
    meta.append(el('span', '', label), el('span', '', `${safeCurrent} of ${safeTotal} · ${pct}%`));

    const track = el('div', 'arc-progress__track');
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-label', label);
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', String(safeTotal));
    track.setAttribute('aria-valuenow', String(safeCurrent));

    const fill = el('div', 'arc-progress__fill' + (emerald ? ' arc-progress__fill--emerald' : ''));
    fill.style.width = pct + '%';
    track.append(fill);

    wrap.append(meta, track);
    return wrap;
  }

  /**
   * Builds a star strip preserving existing course star/reward counts.
   */
  function createStarStrip(earned = 0, total = 3, label = 'Stars') {
    const strip = el('span', 'arc-stars');
    strip.setAttribute('aria-label', `${earned} of ${total} ${label}`);
    for (let i = 0; i < total; i++) {
      const star = el('span', 'arc-star' + (i < earned ? ' arc-star--earned' : ''), '★');
      star.setAttribute('aria-hidden', 'true');
      strip.append(star);
    }
    strip.append(el('span', '', `${earned}/${total} ${label}`));
    return strip;
  }

  /**
   * Builds a high-contrast semantic alert / feedback banner.
   */
  function createAlert({ kind = 'hint', text = '' } = {}) {
    const iconMap = { success: '✓', hint: '✦', warning: '!', error: '✕' };
    const box = el('div', 'arc-alert arc-alert--' + kind);
    box.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    box.append(el('span', '', iconMap[kind] || '✦'), el('span', '', text));
    return box;
  }

  root.ArcadiaUI = {
    applyTheme,
    createDialogueBox,
    createProgressBar,
    createStarStrip,
    createAlert
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
