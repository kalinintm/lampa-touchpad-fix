/* Lampa Touchpad Fix 0.2 - local UI only, no network or data collection. */
(function () {
  'use strict';
  if (window.__lampaTouchpadFix) return;
  const pending = new Map();
  const fractions = new WeakMap();
  let frame = 0;
  const sensitivity = 1;
  let gesture = null;
  const idle = 160;
  function getTarget(e) {
    const target = e.target;
    if (!(target instanceof Element) || e.ctrlKey || e.metaKey ||
        target.closest('input, textarea, select, [contenteditable="true"], video, .player, .player-panel')) return;
    const x = Number(e.deltaX) || 0, y = Number(e.deltaY) || 0;
    if (!x && !y) return;
    const now = performance.now();
    const row = target.closest('.items-line');
    const fresh = !gesture || now - gesture.time > idle || (row && gesture.row && row !== gesture.row);
    if (fresh) gesture = {axis: e.shiftKey || Math.abs(x) > Math.abs(y) ? 'x' : 'y', time: now, row: row};
    gesture.time = now;
    const axis = gesture.axis;
    const horizontal = axis === 'x';
    let el = target.closest('.scroll');
    if (horizontal && row) {
      const inner = row.querySelector('.scroll--horizontal');
      if (inner && (!el || !el.classList.contains('scroll--horizontal'))) el = inner;
    }
    while (el) {
      const isHorizontal = el.classList.contains('scroll--horizontal');
      if (isHorizontal === horizontal) {
        const body = el.querySelector('.scroll__body');
        const size = horizontal ? 'scrollWidth' : 'scrollHeight';
        const client = horizontal ? 'clientWidth' : 'clientHeight';
        if (el[size] > el[client] + 1 || (el.Scroll && body && body[size] > el[client] + 1)) {
          let delta = horizontal ? (e.shiftKey && !x ? y : x) : y;
          if (e.deltaMode === 1) delta *= 16;
          else if (e.deltaMode === 2) delta *= el[client];
          return { el, axis, delta: delta * sensitivity };
        }
      }
      el = el.parentElement && el.parentElement.closest('.scroll');
    }
  }
  function flush() {
    frame = 0;
    for (const [el, item] of pending) {
      if (!el.isConnected) continue;
      const total = item.delta + (fractions.get(el) || 0);
      const delta = Math.trunc(total);
      fractions.set(el, total - delta);
      if (!delta) continue;
      const horizontal = item.axis === 'x';
      const tv = window.Lampa && Lampa.Platform && Lampa.Platform.screen && Lampa.Platform.screen('tv');
      if (tv && el.Scroll && typeof el.Scroll.shift === 'function') {
        el.Scroll.shift(delta);
        if (typeof el.Scroll.onScroll === 'function' && typeof el.Scroll.position === 'function') el.Scroll.onScroll(-el.Scroll.position());
        if (typeof el.Scroll.onEnd === 'function' && typeof el.Scroll.isEnd === 'function' && el.Scroll.isEnd()) el.Scroll.onEnd();
      } else {
        const pos = horizontal ? el.scrollLeft : el.scrollTop;
        el.scrollTo(horizontal ? {left: pos + delta, behavior: 'instant'} : {top: pos + delta, behavior: 'instant'});
        if ((horizontal ? el.scrollLeft : el.scrollTop) === pos) fractions.delete(el);
      }
    }
    pending.clear();
  }
  function wheel(e) {
    const item = getTarget(e);
    if (!item) {
      // A horizontal gesture at a row boundary must not fall through to Lampa's vertical handler.
      if (gesture && gesture.axis === 'x' && performance.now() - gesture.time < idle && e.target instanceof Element && e.target.closest('.items-line,.scroll') && !e.ctrlKey && !e.metaKey && !e.target.closest('input,textarea,select,[contenteditable="true"],video,.player,.player-panel')) {
        e.preventDefault(); e.stopImmediatePropagation();
      }
      return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    const previous = pending.get(item.el);
    if (previous) previous.delta += item.delta;
    else pending.set(item.el, item);
    if (!frame) frame = requestAnimationFrame(flush);
  }
  function legacy(e) {
    // Block only Lampa's duplicate legacy handler in areas handled by wheel.
    const target = e.target;
    if (!(target instanceof Element) || e.ctrlKey || e.metaKey || target.closest('input,textarea,select,[contenteditable="true"],video,.player,.player-panel')) return;
    if (target.closest('.scroll,.items-line')) e.stopImmediatePropagation();
  }
  window.addEventListener('wheel', wheel, {capture: true, passive: false});
  window.addEventListener('mousewheel', legacy, {capture: true, passive: true});
  window.__lampaTouchpadFix = {remove: function () {
    window.removeEventListener('wheel', wheel, true);
    window.removeEventListener('mousewheel', legacy, true);
    if (frame) cancelAnimationFrame(frame);
    pending.clear();
    delete window.__lampaTouchpadFix;
  }};
})();
