// background music: Libu-Libong Buwan, paulit-ulit
const Music = (() => {
  const btn = $('#music');
  const song = new Audio('audio/libu-libong-buwan.m4a');
  song.loop = true;
  song.volume = .5; // hindi sinusunod ng iPhone, kaya nagpa-pause pag may voice message
  let on = false, held = false;

  const label = () => btn.textContent = on ? 'music: on' : 'music: off';
  function sync() {
    label();
    if (on && !held && !document.hidden) song.play().catch(() => { if (!held) { on = false; label(); } });
    else song.pause();
  }

  btn.addEventListener('click', () => { on = !on; held = false; sync(); });
  document.addEventListener('visibilitychange', sync);

  return {
    start() { btn.hidden = false; on = true; sync(); },
    hold(value) { held = value; sync(); },
  };
})();
