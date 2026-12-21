'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const input = document.getElementById('game-search');
  const grid = document.getElementById('game-grid');
  if (input && grid) {
    const cards = Array.from(grid.querySelectorAll('.game-card'));
    const count = document.getElementById('search-count');
    const empty = document.getElementById('no-results');
    const normalize = s => s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
    function filter() {
      const terms = normalize(input.value).split(' ').filter(Boolean);
      let shown = 0;
      cards.forEach(card => {
        card.hidden = !terms.every(term => normalize(card.dataset.name).includes(term));
        if (!card.hidden) shown++;
      });
      count.textContent = shown + (shown === 1 ? ' game' : ' games');
      empty.hidden = shown !== 0;
    }
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => { if (e.key === 'Escape') { input.value = ''; filter(); } });
    grid.querySelectorAll('img').forEach(img => {
      const fallback = () => {
        if (!img.classList.contains('thumb-fallback')) {
          img.classList.add('thumb-fallback'); img.src='../images/logo.png';
        }
      };
      img.addEventListener('error', fallback);
      if (img.complete && !img.naturalWidth) fallback();
    });
  }
});
