{
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Copy the email address
$$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  let done = true;
  try { await navigator.clipboard.writeText(b.dataset.copy); } catch { done = false; getSelection().selectAllChildren($('a', b.parentElement)); }
  b.textContent = done ? 'Copied' : 'Selected, now copy it';
  $('[role=status]', b.parentElement).textContent = b.textContent;
  setTimeout(() => { b.textContent = 'Copy email'; }, 2500);
}));

// Rows that scroll sideways: a tab stop only while there's something to scroll, and arrows for a mouse
$$('.strip,.three').forEach((row) => {
  const name = row.getAttribute('aria-label'), nudge = document.createElement('div');
  nudge.className = 'nudge';
  nudge.innerHTML = [['Back', 'M11 3 5 9l6 6'], ['More', 'M7 3l6 6-6 6']].map(([word, d]) => `<button type="button" aria-label="${word}: ${name}"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="${d}"/></svg></button>`).join('');
  const [back, more] = nudge.children;
  const update = () => {
    const room = row.scrollWidth - row.clientWidth;
    nudge.hidden = room < 2;
    if (room < 2) row.removeAttribute('tabindex'); else row.tabIndex = 0;
    back.setAttribute('aria-disabled', row.scrollLeft < 2);
    more.setAttribute('aria-disabled', row.scrollLeft > room - 2);
  };
  const go = (way) => row.scrollBy({ left: way * row.clientWidth * .7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  back.addEventListener('click', () => go(-1));
  more.addEventListener('click', () => go(1));
  row.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(row);
  if (row.matches('.strip')) row.after(nudge);
  update();
});

// In the one-page preview, every page is a view
const views = $$('[data-view]');
if (views.length) {
  const show = (first) => {
    const id = location.hash.slice(1) || 'home', spot = document.getElementById(id);
    const view = views.find((v) => v.dataset.view === id) || spot?.closest('[data-view]');
    if (!view) return;
    views.forEach((v) => { v.hidden = v !== view; });
    if (spot) spot.scrollIntoView({ behavior: 'instant' }); else if (first !== true) scrollTo({ top: 0, behavior: 'instant' });
  };
  addEventListener('hashchange', show);
  show(true);
}
}
