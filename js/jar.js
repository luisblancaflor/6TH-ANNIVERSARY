(() => {
  const jar = $('#jar'), out = $('#reason');
  let bag = [];
  jar.addEventListener('click', () => {
    // walang ulit hanggat hindi nauubos
    if (!bag.length) bag = [...REASONS].sort(() => Math.random() - .5);
    out.textContent = bag.pop();
    out.classList.remove('pop'); void out.offsetWidth; out.classList.add('pop');
    const r = jar.getBoundingClientRect();
    Petals.burst(r.left + r.width / 2, r.top + 20, 18);
  });
})();
