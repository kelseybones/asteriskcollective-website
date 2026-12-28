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
