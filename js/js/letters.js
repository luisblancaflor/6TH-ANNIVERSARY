(() => {
  const paper = $('#paper');
  LETTERS.forEach(([id, title, text]) => {
    const b = make('button', { type: 'button', className: 'mail' },
      make('i'), make('span', { textContent: title }));
    b.onclick = () => {
      $('h3', paper).textContent = title;
      const body = $('.body', paper);
      body.textContent = store.get('text', {})['letter_' + id] || text;
      body.dataset.edit = 'letter_' + id;
      body.contentEditable = document.body.classList.contains('editing');
      $('article', paper).dataset.sign = 'slowadv';
      paper.showModal();
      paper.scrollTop = 0;
    };
    $('#letters').append(b);
  });
})();
