// Auto upload sa GitHub repo.
// HUWAG ilagay ang token dito sa code. Ita-type lang siya sa button,
// tapos naka save sa phone/browser na yun lang.
const GitHub = (() => {
  const LIST = 'data/added.json';
  const config = () => store.get('github', null);

  // hinuhulaan yung username at repo galing sa link ng GitHub Pages
  function guess() {
    if (!location.hostname.endsWith('.github.io')) return '';
    const owner = location.hostname.split('.')[0];
    return `${owner}/${location.pathname.split('/')[1] || location.hostname}`;
  }

  async function api(path, options = {}) {
    const { repo, token } = config();
    const res = await fetch(`https://api.github.com/repos/${repo}${path}`, {
      cache: 'no-store', ...options,
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) throw Object.assign(new Error('GitHub ' + res.status), { status: res.status });
    return res.json();
  }

  // base64 na okay sa emoji at kahit anong letra
  const encode = text => btoa(String.fromCharCode(...new TextEncoder().encode(text)));
  const decode = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\n/g, '')), c => c.charCodeAt(0)));

  const put = (path, content, message, sha) =>
    api(`/contents/${path}`, { method: 'PUT', body: JSON.stringify({ message, content, sha }) });

  async function addToList(entry, retry = true) {
    let list = [], sha;
    try {
      const file = await api(`/contents/${LIST}`);
      list = JSON.parse(decode(file.content));
      sha = file.sha;
    } catch (e) {
      if (e.status !== 404) throw e; // 404 = first upload pa lang
    }
    list.push(entry);
    try {
      await put(LIST, encode(JSON.stringify(list, null, 2)), 'dagdag caption', sha);
    } catch (e) {
      if (retry && e.status === 409) return addToList(entry, false);
      throw e;
    }
  }

  return {
    ready: () => Boolean(config()),
    async upload(dataUrl, text) {
      const id = 'new' + Date.now();
      const path = `images/added/${id}.jpg`;
      await put(path, dataUrl.split(',')[1], 'dagdag picture');
      await addToList({ id, text, path });
      return { id, text, path };
    },
    async connect() {
      const repo = prompt('GitHub repo (username/repo):', config()?.repo || guess());
      if (!repo) return false;
      const token = prompt('I-paste yung GitHub token:');
      if (!token) return false;
      store.set('github', { repo: repo.trim(), token: token.trim() });
      try {
        await api('');
        return true;
      } catch {
        this.disconnect();
        alert('Hindi maka-connect. Check mo yung pangalan ng repo at token.');
        return false;
      }
    },
    disconnect() { try { localStorage.removeItem('us_github'); } catch {} },
  };
})();
