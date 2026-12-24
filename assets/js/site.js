// Remembers the language and copies the e-mail address. The site works without it.
(() => {
  if (document.querySelector('link[hreflang]')) {
    try { localStorage.setItem('leandre-lang', document.documentElement.lang); } catch (e) { /* storage blocked */ }
  }
  document.querySelectorAll('.copy').forEach(btn => btn.addEventListener('click', () => {
    const label = btn.textContent;
    const select = () => getSelection().selectAllChildren(document.querySelector('.addr'));
    if (!navigator.clipboard) { select(); return; }
    navigator.clipboard.writeText(btn.dataset.copy).then(() => {
      btn.textContent = btn.dataset.done;
      setTimeout(() => { btn.textContent = label; }, 1800);
    }, select);
  }));
})();
