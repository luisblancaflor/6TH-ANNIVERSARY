// music box na gawa sa Web Audio, walang mp3 na kailangan
const Music = (() => {
  const btn = $('#music');
  // sariling tugtog, C - Am - F - G
  const notes = [72,76,79,76, 69,72,76,72, 65,69,72,77, 67,71,74,79,
                 76,79,84,79, 72,76,81,76, 72,77,81,84, 83,79,74,71];
  let ctx, timer, step = 0, on = false;

  function ring(midi, gain) {
    const t = ctx.currentTime, f = 440 * 2 ** ((midi - 69) / 12);
    [[1, 1], [3, .12]].forEach(([mult, vol]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(gain * vol, t + .01);
      g.gain.exponentialRampToValueAtTime(.0001, t + 1.8);
      o.connect(g).connect(ctx.destination);
      o.start(t); o.stop(t + 2);
    });
  }

  function tick() {
    ring(notes[step % notes.length], .07);
    if (step % 4 === 0) ring(notes[step % notes.length] - 24, .05);
    step++;
  }

  function play() {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
    clearInterval(timer);
    timer = setInterval(tick, 430);
    on = true; btn.textContent = 'music: on';
  }

  function pause() {
    clearInterval(timer);
    on = false; btn.textContent = 'music: off';
  }

  btn.addEventListener('click', () => on ? pause() : play());
  document.addEventListener('visibilitychange', () => {
    if (!on) return;
    document.hidden ? clearInterval(timer) : play();
  });

  return { start() { btn.hidden = false; try { play(); } catch { pause(); } } };
})();
