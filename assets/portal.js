(function () {
  const THEME_KEY = 'bd-portal-theme';

  function applyStoredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    updateThemeButton();
  }

  function isCurrentlyDark() {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark') return true;
    if (attr === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function updateThemeButton() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.textContent = isCurrentlyDark() ? '☀️ Light Mode' : '🌙 Dark Mode';
  }

  function toggleTheme() {
    const next = isCurrentlyDark() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    updateThemeButton();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function encodeGitHubPath(path) {
    if (!path) return '';
    return path.split('/').map(encodeURIComponent).join('/');
  }

  function buildGitHubUrl(data, item) {
    const base = `https://github.com/${data.repoOwner}/${data.repoName}`;
    if (!item.folder) return base;
    return `${base}/tree/${data.branch}/${encodeGitHubPath(item.folder)}`;
  }

  function buildDemoUrl(path) {
    return encodeGitHubPath(path);
  }

  function render() {
    const data = window.COURSEWORK_DATA;
    const container = document.getElementById('portal-sections');
    const searchInput = document.getElementById('search-input');
    const resultCount = document.getElementById('result-count');
    const totalPill = document.getElementById('total-count-pill');
    const filterButtons = Array.from(document.querySelectorAll('.filter-pill'));

    if (!data || !Array.isArray(data.items)) {
      container.innerHTML = '<div class="empty-state">Unable to load coursework data (<code>assets/readme-data.js</code>).</div>';
      return;
    }

    totalPill.textContent = `📚 ${data.items.length} Documented Modules`;

    let activeFilter = 'All';
    let searchTerm = '';

    const categoryMeta = [
      { key: 'Overview', icon: '📘', title: 'Course & Curriculum Overviews' },
      { key: 'Lab Work', icon: '🧪', title: 'Lab Experiments' },
      { key: 'Theory Work', icon: '📖', title: 'Theory Lectures' },
      { key: 'Assignments & Exams', icon: '📝', title: 'Assignments & Exams' }
    ];

    function matches(item) {
      if (activeFilter === 'Live Demos' && !item.liveDemo) {
        return false;
      } else if (activeFilter !== 'All' && activeFilter !== 'Live Demos' && item.category !== activeFilter) {
        return false;
      }

      if (!searchTerm) return true;
      const haystack = [
        item.title,
        item.description,
        item.badge,
        item.category,
        item.folder,
        item.readmePath,
        ...(Array.isArray(item.tags) ? item.tags : [])
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(searchTerm);
    }

    function draw() {
      const filtered = data.items.filter(matches);
      resultCount.textContent = `Showing ${filtered.length} of ${data.items.length} items`;

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <p><strong>No coursework matched your filter.</strong></p>
            <p>Try clearing the search box or switching back to <em>All</em>.</p>
          </div>
        `;
        return;
      }

      let html = '';
      for (const cat of categoryMeta) {
        const items = filtered.filter((it) => it.category === cat.key);
        if (items.length === 0) continue;

        html += `
          <section class="category-section">
            <div class="section-heading">
              <h2><span>${cat.icon}</span> ${escapeHtml(cat.title)}</h2>
              <span class="section-count">${items.length}</span>
            </div>
            <div class="item-list">
        `;

        for (const item of items) {
          const tags = Array.isArray(item.tags) ? item.tags : [];
          const ghUrl = buildGitHubUrl(data, item);
          const demoBtn = item.liveDemo
            ? `<a class="btn btn-sm btn-purple" href="${escapeHtml(buildDemoUrl(item.liveDemo))}" target="_blank" rel="noopener">🚀 Live Demo</a>`
            : '';

          const extraCount = Array.isArray(item.subDocs) ? item.subDocs.length : (item.subDocs ? 1 : 0);
          const reportLabel = extraCount > 0 ? `📖 README Report (+${extraCount})` : '📖 README Report';

          html += `
            <article class="item">
              <div class="item-top">
                <div class="item-title-row">
                  <span class="item-badge">${escapeHtml(item.badge)}</span>
                  <h3>${escapeHtml(item.title)}</h3>
                </div>
                <span class="item-path">${escapeHtml(item.readmePath)}</span>
              </div>
              <p class="item-desc">${escapeHtml(item.description)}</p>
              <div class="item-bottom">
                <div class="tech-tags">
                  ${tags.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}
                </div>
                <div class="item-actions">
                  <a class="btn btn-sm btn-dark" href="${escapeHtml(ghUrl)}" target="_blank" rel="noopener">🐙 Code</a>
                  ${demoBtn}
                  <a class="btn btn-sm btn-primary" href="report.html?id=${encodeURIComponent(item.id)}">${reportLabel}</a>
                  <a class="btn btn-sm btn-success" href="report.html?id=${encodeURIComponent(item.id)}&amp;download=1">📥 PDF</a>
                </div>
              </div>
            </article>
          `;
        }

        html += `
            </div>
          </section>
        `;
      }

      container.innerHTML = html;
    }

    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.trim().toLowerCase();
      draw();
    });

    for (const btn of filterButtons) {
      btn.addEventListener('click', () => {
        for (const b of filterButtons) b.classList.remove('active');
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter') || 'All';
        draw();
      });
    }

    draw();
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyStoredTheme();
    const toggle = document.getElementById('theme-toggle');
    if (toggle) toggle.addEventListener('click', toggleTheme);
    render();
  });
})();
