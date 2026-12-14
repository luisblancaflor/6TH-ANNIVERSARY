(() => {
  const list = $('#todo');
  let items = store.get('bucket', BUCKET.map(t => ({ t, done: false })));

  function render() {
    list.replaceChildren(...items.map(item => {
      const box = make('input', { type: 'checkbox', checked: item.done });
      box.onchange = () => {
        item.done = box.checked;
        store.set('bucket', items);
        if (item.done) {
          const r = box.getBoundingClientRect();
          Petals.burst(r.left, r.top, 30);
        }
      };
      return make('li', {}, make('label', {}, box, make('span', { textContent: item.t })));
    }));
  }

  $('#todo-form').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#todo-input'), t = input.value.trim();
    if (!t) return;
    items.push({ t, done: false });
    store.set('bucket', items);
    input.value = '';
    render();
  });
  render();
})();
