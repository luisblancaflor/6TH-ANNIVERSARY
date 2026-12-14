// Customize = pwede i-type direkta yung mga text. Add photo = dagdag picture.
// Text edits: sa browser lang. Photos: sa GitHub kung naka connect.
(() => {
  const btn = $('#customize');
  const saved = () => store.get('text', {});

  function apply() {
    const on = document.body.classList.contains('editing');
    document.querySelectorAll('[data-edit]').forEach(el => {
      const v = saved()[el.dataset.edit];
      if (v && el.textContent !== v) el.textContent = v;
      el.contentEditable = on;
    });
  }

  btn.addEventListener('click', () => {
    const on = document.body.classList.toggle('editing');
    btn.textContent = on ? 'Tapos na mag-edit' : 'Customize';
    btn.setAttribute('aria-pressed', on);
    apply();
  });

  document.addEventListener('input', e => {
    const el = e.target.closest('[data-edit]');
    if (el) store.set('text', { ...saved(), [el.dataset.edit]: el.innerText });
  });
  document.addEventListener('rendered', apply);

  $('#upload').addEventListener('change', e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = async () => {
        const k = Math.min(1, 1200 / Math.max(img.width, img.height));
        const c = make('canvas', { width: img.width * k, height: img.height * k });
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        const text = prompt('Caption para sa picture:', '') || 'Bagong memory natin';
        const src = c.toDataURL('image/jpeg', .8);

        if (GitHub.ready()) {
          const label = $('#upload').parentElement.firstChild;
          label.textContent = 'Uploading... ';
          $('#upload').disabled = true;
          try {
            const photo = await GitHub.upload(src, text);
            Gallery.add({ ...photo, src }); // src muna habang nagde-deploy pa
            $('#litrato').scrollIntoView();
            alert('Na-upload na sa GitHub! Mga ilang minuto bago makita sa ibang phone.');
            return;
          } catch (err) {
            alert(`Hindi na-upload (${err.message}). Ise-save ko muna sa phone na to.`);
          } finally {
            label.textContent = '+ Add Our Photo';
            $('#upload').disabled = false;
          }
        }

        const added = store.get('added', []);
        added.push({ id: 'new' + Date.now(), text, src });
        if (!store.set('added', added)) return alert('Puno na yung storage ng browser, hindi na-save.');
        Gallery.render();
        $('#litrato').scrollIntoView();
      };
      img.onerror = () => alert('Hindi mabasa yung picture. Subukan mo JPG o PNG.');
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  const gh = $('#github');
  const label = () => gh.textContent = GitHub.ready() ? 'Disconnect GitHub' : 'Connect GitHub';
  gh.addEventListener('click', async () => {
    if (GitHub.ready()) GitHub.disconnect();
    else if (await GitHub.connect()) alert('Connected! Pag nag Add Photo ka, diretso na sa GitHub.');
    label();
  });
  label();

  apply();
})();
