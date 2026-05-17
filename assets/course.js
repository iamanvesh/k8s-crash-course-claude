// Operations Manual — minimal interactivity
(function () {
  const KEY = 'k8s-manual-theme';
  const root = document.documentElement;

  // restore theme preference
  const saved = localStorage.getItem(KEY);
  if (saved === 'dark' || saved === 'light') {
    root.dataset.theme = saved;
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.dataset.theme = 'dark';
  }

  // wire up toggle once DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('.theme-toggle');
    if (btn) {
      const sync = () => {
        const mode = root.dataset.theme === 'dark' ? 'dark' : 'light';
        btn.textContent = mode === 'dark' ? '☼ light' : '☾ dark';
      };
      sync();
      btn.addEventListener('click', () => {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        localStorage.setItem(KEY, next);
        sync();
      });
    }

    // mark current chapter in the ladder (if present)
    const here = document.body.dataset.chapter;
    if (here) {
      document.querySelectorAll('.ladder a').forEach(a => {
        if (a.dataset.ch === here) a.classList.add('is-current');
      });
    }

    // build in-page rail from h2s, if a .rail element exists and is empty
    const rail = document.querySelector('.rail ul');
    if (rail && !rail.children.length) {
      const heads = document.querySelectorAll('.content h2');
      heads.forEach(h => {
        if (!h.id) {
          h.id = h.textContent.trim().toLowerCase()
                   .replace(/[^\w\s-]/g,'').replace(/\s+/g,'-');
        }
        const li = document.createElement('li');
        const a  = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        rail.appendChild(li);
      });
    }
  });
})();
