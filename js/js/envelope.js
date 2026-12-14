$('#seal').addEventListener('click', e => {
  const r = e.currentTarget.getBoundingClientRect();
  const lock = $('#lock');
  e.currentTarget.disabled = true;
  lock.classList.add('open');
  Petals.burst(r.left + r.width / 2, r.top + r.height / 2, 80);
  Music.start();
  setTimeout(() => {
    lock.classList.add('gone');
    document.body.classList.remove('locked');
    setTimeout(() => lock.remove(), 700);
  }, calm ? 0 : 1100);
});
