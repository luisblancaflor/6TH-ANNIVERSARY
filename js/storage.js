// localStorage na hindi nagca-crash pag naka private mode o puno na
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem('us_' + key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('us_' + key, JSON.stringify(value)); return true; }
    catch { return false; }
  },
};

const $ = (s, el = document) => el.querySelector(s);
const make = (tag, props = {}, ...kids) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...kids);
  return el;
};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
