(() => {
  const box = $('#counter');
  const labels = ['years', 'months', 'days', 'hours', 'mins', 'secs'];
  const cells = labels.map(l => {
    const n = make('b', { textContent: '0' });
    box.append(make('div', {}, n, make('span', { textContent: l })));
    return n;
  });

  const addMonths = m => new Date(START.getFullYear(), START.getMonth() + m, START.getDate());

  function update() {
    const now = new Date();
    let months = (now.getFullYear() - START.getFullYear()) * 12 + now.getMonth() - START.getMonth();
    if (addMonths(months) > now) months--;
    let s = Math.floor((now - addMonths(months)) / 1000);
    const d = Math.floor(s / 86400); s %= 86400;
    const vals = [Math.floor(months / 12), months % 12, d, Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60];
    vals.forEach((v, i) => cells[i].textContent = v);
  }
  update();
  setInterval(update, 1000);
})();
