const Gallery = (() => {
  const wall = $('#wall'), box = $('#lightbox');
  const groups = { all: 'Lahat', una: 'Noong una', rides: 'Rides', dates: 'Dates', kulit: 'Kulitan', bago: 'Dinagdag' };
  let filter = 'all', view = [], at = 0;
  let uploaded = []; // galing sa data/added.json ng repo

  const all = () => [
    ...PHOTOS.map(([id, cat, text]) => ({ id, cat, text, thumb: `images/thumbs/${id}.jpg`, full: `images/${id}.jpg` })),
    ...uploaded.map(p => ({ ...p, cat: 'bago', thumb: p.src || p.path, full: p.src || p.path })),
    ...store.get('added', []).map(p => ({ ...p, cat: 'bago', thumb: p.src, full: p.src })),
  ];
  const caption = p => store.get('text', {})['photo_' + p.id] || p.text;

  function render() {
    const photos = all();
    view = photos.filter(p => filter === 'all' || p.cat === filter);
    wall.replaceChildren(...view.map(p => {
      const cap = make('p', { textContent: caption(p) });
      cap.dataset.edit = 'photo_' + p.id;
      const img = make('img', { src: p.thumb, alt: caption(p), loading: 'lazy' });
      img.onerror = () => { img.onerror = null; img.src = p.full; };
      const btn = make('button', { type: 'button' }, img);
      btn.dataset.open = p.id;
      return make('figure', {}, btn, cap);
    }));
    $('#filters').replaceChildren(...Object.entries(groups)
      .filter(([k]) => k === 'all' || photos.some(p => p.cat === k))
      .map(([k, name]) => {
        const b = make('button', { type: 'button', textContent: name });
        b.setAttribute('aria-pressed', k === filter);
        b.onclick = () => { filter = k; render(); };
        return b;
      }));
    document.dispatchEvent(new Event('rendered'));
  }

  function show(i) {
    at = (i + view.length) % view.length;
    const p = view[at];
    Object.assign($('img', box), { src: p.full, alt: caption(p) });
    $('figcaption', box).textContent = caption(p);
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-open]');
    if (!b || document.body.classList.contains('editing')) return;
    let i = view.findIndex(p => p.id === b.dataset.open);
    if (i < 0) { filter = 'all'; render(); i = view.findIndex(p => p.id === b.dataset.open); }
    show(i);
    box.showModal();
  });

  $('.prev', box).onclick = () => show(at - 1);
  $('.next', box).onclick = () => show(at + 1);
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
  let startX = 0;
  box.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
  box.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  });

  render();
  // gagana lang pag naka host (hindi pag binuksan as file)
  fetch('data/added.json', { cache: 'no-store' })
    .then(r => r.ok ? r.json() : [])
    .then(list => { uploaded.push(...list.filter(p => !uploaded.some(u => u.id === p.id))); render(); })
    .catch(() => {});

  return { render, add(photo) { uploaded.push(photo); render(); } };
})();

// pang isara ng kahit anong dialog
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('.x')) d.close(); });
});
