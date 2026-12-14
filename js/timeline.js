(() => {
  const list = $('#timeline');
  TIMELINE.forEach(([year, date, title, img, text], i) => {
    const note = PHOTOS.find(p => p[0] === img);
    const pic = make('button', { type: 'button', className: 'pic' },
      make('img', { src: `images/thumbs/${img}.jpg`, alt: note ? note[2] : title, loading: 'lazy' }));
    pic.dataset.open = img;
    const body = make('p', { textContent: text });
    body.dataset.edit = 'time' + i;
    list.append(make('li', {}, pic, make('div', {},
      make('small', { textContent: `${year}, ${date}` }),
      make('h3', { textContent: title }), body)));
  });

  const road = $('.road'), fill = $('.road-fill');
  function progress() {
    const r = road.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .65 - r.top) / r.height));
    fill.style.transform = `scaleY(${p})`;
  }
  addEventListener('scroll', progress, { passive: true });
  addEventListener('resize', progress);
  progress();
})();
