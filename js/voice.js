// mga voice message: isa lang tutugtog, tahimik muna yung background music
(() => {
  const all = [...document.querySelectorAll('.voice')];
  const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  all.forEach(card => {
    const audio = card.querySelector('audio'), btn = card.querySelector('button');
    const bar = card.querySelector('input'), clock = card.querySelector('time');
    const length = () => Number.isFinite(audio.duration) ? audio.duration : +card.dataset.length;

    function draw() {
      const part = audio.currentTime / length();
      bar.value = part * 1000;
      bar.style.setProperty('--done', part * 100 + '%');
      clock.textContent = time(audio.currentTime || length());
    }
    function state() {
      const playing = !audio.paused;
      card.classList.toggle('playing', playing);
      btn.setAttribute('aria-label', (playing ? 'I-pause: ' : 'Pakinggan: ') + card.querySelector('h3').textContent);
      Music.hold(all.some(c => !c.querySelector('audio').paused));
    }

    btn.addEventListener('click', () => {
      if (!audio.paused) return audio.pause();
      all.forEach(c => c !== card && c.querySelector('audio').pause());
      Music.hold(true);
      audio.play().catch(state);
    });
    bar.addEventListener('input', () => { audio.currentTime = bar.value / 1000 * length(); draw(); });
    audio.addEventListener('play', state);
    audio.addEventListener('pause', state);
    audio.addEventListener('ended', () => { audio.currentTime = 0; state(); });
    audio.addEventListener('timeupdate', draw);
    draw(); state();
  });
})();
