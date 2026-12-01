(function () {
  const THEME_KEY = 'bd-portal-theme';

  function applyStoredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }

  function showToast(msg, durationMs) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('visible');
    if (durationMs !== 0) {
      clearTimeout(toast._timer);
      toast._timer = setTimeout(() => {
        toast.classList.remove('visible');
      }, durationMs || 3200);
    }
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

  function normalizeArray(val) {
    if (Array.isArray(val)) return val;
    if (val === null || val === undefined || val === '') return [];
    return [val];
  }

  // Fallback lightweight Markdown parser if CDN marked.js is unreachable offline
  function fallbackMarkdownToHtml(md) {
    const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
    let html = '';
    let inCode = false;
    let inList = false;
    let codeLang = '';
    let codeBuf = [];

    function flushList() {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
    }

    function inlineFormat(text) {
      return escapeHtml(text)
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
    }

    for (const line of lines) {
      if (line.startsWith('```')) {
        flushList();
        if (!inCode) {
          inCode = true;
          codeLang = line.slice(3).trim();
          codeBuf = [];
        } else {
          html += `<pre><code class="language-${escapeHtml(codeLang)}">${escapeHtml(codeBuf.join('\n'))}</code></pre>`;
          inCode = false;
        }
        continue;
      }
      if (inCode) {
        codeBuf.push(line);
        continue;
      }
      if (/^---+$/.test(line.trim())) {
        flushList();
        html += '<hr />';
        continue;
      }
      const hMatch = line.match(/^(#{1,4})\s+(.*)$/);
      if (hMatch) {
        flushList();
        const lvl = hMatch[1].length;
        html += `<h${lvl}>${inlineFormat(hMatch[2])}</h${lvl}>`;
        continue;
      }
      const liMatch = line.match(/^[-*]\s+(.*)$/);
      if (liMatch) {
        if (!inList) {
          html += '<ul>';
          inList = true;
        }
        html += `<li>${inlineFormat(liMatch[1])}</li>`;
        continue;
      }
      if (line.trim() === '') {
        flushList();
        continue;
      }
      flushList();
      html += `<p>${inlineFormat(line)}</p>`;
    }
    flushList();
    return html;
  }

  function renderMarkdown(md) {
    if (window.marked && typeof window.marked.parse === 'function') {
      return window.marked.parse(String(md || ''), { gfm: true, breaks: false });
    }
    return fallbackMarkdownToHtml(md);
  }

  async function loadLatestMarkdown(item, pathOverride) {
    const targetPath = pathOverride || item.readmePath;
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const res = await fetch(encodeGitHubPath(targetPath), { cache: 'no-store' });
        if (res.ok) {
          return await res.text();
        }
      } catch (_) {
        // Fall back to bundled data
      }
    }
    if (!pathOverride || pathOverride === item.readmePath) {
      return item.markdown || '';
    }
    const subs = normalizeArray(item.subDocs);
    const found = subs.find((s) => s.path === pathOverride);
    return found ? found.content : '';
  }

  function enhanceCodeBlocks(container) {
    const pres = container.querySelectorAll('pre');
    pres.forEach((pre) => {
      if (pre.classList.contains('tree-pre')) return;
      if (pre.parentElement && pre.parentElement.classList.contains('code-block-wrap')) return;

      const wrap = document.createElement('div');
      wrap.className = 'code-block-wrap';
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-code-btn no-print';
      btn.setAttribute('data-html2canvas-ignore', 'true');
      btn.textContent = 'Copy';
      btn.addEventListener('click', () => {
        const code = pre.innerText;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(() => {
            btn.textContent = 'Copied!';
            setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
          });
        }
      });
      wrap.appendChild(btn);
    });
  }

  function rewriteRelativeLinks(container, data, item) {
    const links = container.querySelectorAll('a[href]');
    const baseFolder = item.folder || '';
    const repoBase = `https://github.com/${data.repoOwner}/${data.repoName}/tree/${data.branch}`;

    links.forEach((a) => {
      const href = a.getAttribute('href') || '';
      if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) {
        if (href.startsWith('http')) {
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener');
        }
        return;
      }

      const decodedClean = decodeURIComponent(href).replace(/^\.\//, '');
      const resolved = baseFolder ? `${baseFolder}/${decodedClean}` : decodedClean;

      const matched = data.items.find((candidate) => {
        if (candidate.readmePath === resolved) return true;
        if (candidate.folder && (candidate.folder === resolved || `${candidate.folder}/README.md` === resolved)) return true;
        return false;
      });

      if (matched) {
        a.setAttribute('href', `report.html?id=${encodeURIComponent(matched.id)}`);
      } else {
        a.setAttribute('href', `${repoBase}/${encodeGitHubPath(resolved)}`);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener');
      }
    });
  }

  async function downloadPDF(filename) {
    const target = document.getElementById('report-content');
    if (!target) return;

    if (typeof window.html2pdf !== 'function') {
      showToast('PDF library unavailable offline — opening Print / Save as PDF dialog.', 4000);
      window.print();
      return;
    }

    showToast(`Generating ${filename}...`, 0);
    try {
      await window.html2pdf()
        .set({
          margin: [10, 10, 10, 10],
          filename: filename,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
          pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
        })
        .from(target)
        .save();
      showToast(`Downloaded ${filename}`, 3200);
    } catch (err) {
      console.error(err);
      showToast('PDF generation failed — opening Print dialog instead.', 4000);
      window.print();
    }
  }

  async function renderSingleItem(data, item) {
    const contentEl = document.getElementById('report-content');
    const subdocBar = document.getElementById('subdoc-bar');
    const navGithub = document.getElementById('nav-github');
    const navDemo = document.getElementById('nav-demo');
    const navRaw = document.getElementById('nav-raw');
    const prevNextBar = document.getElementById('prev-next-bar');

    document.title = `${item.title} – README Report`;

    const repoUrl = item.folder
      ? `https://github.com/${data.repoOwner}/${data.repoName}/tree/${data.branch}/${encodeGitHubPath(item.folder)}`
      : `https://github.com/${data.repoOwner}/${data.repoName}`;
    navGithub.href = repoUrl;
    navRaw.href = encodeGitHubPath(item.readmePath);

    if (item.liveDemo) {
      navDemo.style.display = 'inline-flex';
      navDemo.href = encodeGitHubPath(item.liveDemo);
    } else {
      navDemo.style.display = 'none';
    }

    const subDocs = normalizeArray(item.subDocs);
    const extraDemos = normalizeArray(item.extraDemos);
    let activeMode = 'main'; // 'main' | 'combined' | subDoc.path

    async function paintDocument() {
      const tags = normalizeArray(item.tags);
      let bodyHtml = '';

      if (activeMode === 'combined' && subDocs.length > 0) {
        const mainMd = await loadLatestMarkdown(item, item.readmePath);
        bodyHtml += `<div class="markdown-body">${renderMarkdown(mainMd)}</div>`;
        for (const sub of subDocs) {
          const subMd = await loadLatestMarkdown(item, sub.path);
          bodyHtml += `
            <hr class="report-divider" />
            <h2 class="report-section-heading">Sub-Document: ${escapeHtml(sub.label)}</h2>
            <div class="markdown-body">${renderMarkdown(subMd)}</div>
          `;
        }
      } else {
        const targetPath = activeMode === 'main' ? item.readmePath : activeMode;
        const md = await loadLatestMarkdown(item, targetPath);
        bodyHtml = `<div class="markdown-body">${renderMarkdown(md)}</div>`;
      }

      const extraDemoHtml = extraDemos.length > 0
        ? `
          <h2 class="report-section-heading no-print" data-html2canvas-ignore="true">Interactive Live Demos</h2>
          <div class="header-actions no-print" data-html2canvas-ignore="true" style="margin-bottom:16px;">
            ${extraDemos.map((d) => `<a class="btn btn-sm btn-purple" href="${escapeHtml(encodeGitHubPath(d.path))}" target="_blank" rel="noopener">🚀 ${escapeHtml(d.label)}</a>`).join('')}
          </div>
        `
        : '';

      const treeHtml = item.tree
        ? `
          <h2 class="report-section-heading">Directory Structure</h2>
          <pre class="tree-pre"><code>${escapeHtml(item.tree)}</code></pre>
        `
        : '';

      contentEl.innerHTML = `
        <span class="report-cat-badge">${escapeHtml(item.category)} • ${escapeHtml(item.badge)}</span>
        <h1 class="report-title">${escapeHtml(item.title)}</h1>

        <div class="meta-grid">
          <div>
            <div class="meta-cell-label">Student</div>
            <div class="meta-cell-value">${escapeHtml(data.studentName)}</div>
          </div>
          <div>
            <div class="meta-cell-label">SAP ID</div>
            <div class="meta-cell-value">${escapeHtml(data.studentId)}</div>
          </div>
          <div>
            <div class="meta-cell-label">Category</div>
            <div class="meta-cell-value">${escapeHtml(item.category)}</div>
          </div>
          <div>
            <div class="meta-cell-label">Source File</div>
            <div class="meta-cell-value">${escapeHtml(activeMode === 'main' || activeMode === 'combined' ? item.readmePath : activeMode)}</div>
          </div>
        </div>

        <div class="report-tags-row">
          ${tags.map((t) => `<span class="report-tag">${escapeHtml(t)}</span>`).join('')}
        </div>

        ${extraDemoHtml}

        <h2 class="report-section-heading">README Documentation</h2>
        ${bodyHtml}
        ${treeHtml}
      `;

      rewriteRelativeLinks(contentEl, data, item);
      enhanceCodeBlocks(contentEl);
    }

    if (subDocs.length > 0) {
      subdocBar.style.display = 'flex';
      let tabsHtml = `<span class="subdoc-label">Included Markdown Files:</span>`;
      tabsHtml += `<button type="button" class="subdoc-tab active" data-doc="main">Main (${escapeHtml(item.readmePath.split('/').pop())})</button>`;
      for (const sub of subDocs) {
        tabsHtml += `<button type="button" class="subdoc-tab" data-doc="${escapeHtml(sub.path)}">${escapeHtml(sub.label)}</button>`;
      }
      tabsHtml += `<button type="button" class="subdoc-tab" data-doc="combined">All Combined (${subDocs.length + 1})</button>`;
      subdocBar.innerHTML = tabsHtml;

      subdocBar.querySelectorAll('.subdoc-tab').forEach((btn) => {
        btn.addEventListener('click', async () => {
          subdocBar.querySelectorAll('.subdoc-tab').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          activeMode = btn.getAttribute('data-doc') || 'main';
          await paintDocument();
        });
      });
    } else {
      subdocBar.style.display = 'none';
    }

    await paintDocument();

    // Previous / Next navigation
    const idx = data.items.findIndex((x) => x.id === item.id);
    const prev = idx > 0 ? data.items[idx - 1] : null;
    const next = idx >= 0 && idx < data.items.length - 1 ? data.items[idx + 1] : null;
    prevNextBar.innerHTML = `
      <div>${prev ? `<a class="btn btn-outline btn-sm" href="report.html?id=${encodeURIComponent(prev.id)}">← ${escapeHtml(prev.badge)}: ${escapeHtml(prev.title)}</a>` : ''}</div>
      <div>${next ? `<a class="btn btn-outline btn-sm" href="report.html?id=${encodeURIComponent(next.id)}">${escapeHtml(next.badge)}: ${escapeHtml(next.title)} →</a>` : ''}</div>
    `;

    return `${data.studentName.replace(/\s+/g, '_')}_${data.studentId}_${item.id.replace(/-/g, '_')}.pdf`;
  }

  async function renderAllCombined(data) {
    const contentEl = document.getElementById('report-content');
    const subdocBar = document.getElementById('subdoc-bar');
    const navGithub = document.getElementById('nav-github');
    const navDemo = document.getElementById('nav-demo');
    const navRaw = document.getElementById('nav-raw');
    const prevNextBar = document.getElementById('prev-next-bar');

    document.title = 'Complete Backend Development README Handbook – Abhay Singh';
    navGithub.href = `https://github.com/${data.repoOwner}/${data.repoName}`;
    navDemo.style.display = 'none';
    navRaw.href = 'README.md';
    subdocBar.style.display = 'none';
    prevNextBar.innerHTML = '';

    let tocHtml = '<ol>';
    let sectionsHtml = '';

    for (const item of data.items) {
      tocHtml += `<li><a href="#doc-${escapeHtml(item.id)}">${escapeHtml(item.badge)} — ${escapeHtml(item.title)}</a> <code>${escapeHtml(item.readmePath)}</code></li>`;
      const md = await loadLatestMarkdown(item, item.readmePath);
      sectionsHtml += `
        <hr class="report-divider" />
        <section id="doc-${escapeHtml(item.id)}">
          <span class="report-cat-badge">${escapeHtml(item.category)} • ${escapeHtml(item.badge)}</span>
          <h2 class="report-section-heading">${escapeHtml(item.title)}</h2>
          <p style="font-size:0.85rem;color:#64748b;margin-top:-6px;">Source: <code>${escapeHtml(item.readmePath)}</code></p>
          <div class="markdown-body">${renderMarkdown(md)}</div>
        </section>
      `;
    }
    tocHtml += '</ol>';

    contentEl.innerHTML = `
      <span class="report-cat-badge">Complete Portfolio Handbook</span>
      <h1 class="report-title">Backend Development – All README Documentation</h1>
      <div class="meta-grid">
        <div>
          <div class="meta-cell-label">Student</div>
          <div class="meta-cell-value">${escapeHtml(data.studentName)}</div>
        </div>
        <div>
          <div class="meta-cell-label">SAP ID</div>
          <div class="meta-cell-value">${escapeHtml(data.studentId)}</div>
        </div>
        <div>
          <div class="meta-cell-label">Included Modules</div>
          <div class="meta-cell-value">${data.items.length} READMEs</div>
        </div>
        <div>
          <div class="meta-cell-label">Generated</div>
          <div class="meta-cell-value">${escapeHtml(data.generatedAt)}</div>
        </div>
      </div>
      <h2 class="report-section-heading">Table of Contents</h2>
      <div class="markdown-body">${tocHtml}</div>
      ${sectionsHtml}
    `;

    enhanceCodeBlocks(contentEl);
    return `${data.studentName.replace(/\s+/g, '_')}_${data.studentId}_Backend_Development_All_READMEs.pdf`;
  }

  document.addEventListener('DOMContentLoaded', async () => {
    applyStoredTheme();

    const data = window.COURSEWORK_DATA;
    const contentEl = document.getElementById('report-content');
    if (!data || !Array.isArray(data.items)) {
      contentEl.innerHTML = '<p>Unable to load coursework metadata (<code>assets/readme-data.js</code>).</p>';
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'root-readme';
    const autoDownload = params.get('download') === '1';

    let pdfFilename = 'Backend-Development-README.pdf';
    if (id === 'all-readmes') {
      pdfFilename = await renderAllCombined(data);
    } else {
      const item = data.items.find((it) => it.id === id) || data.items[0];
      pdfFilename = await renderSingleItem(data, item);
    }

    document.getElementById('btn-download-pdf').addEventListener('click', () => {
      downloadPDF(pdfFilename);
    });
    document.getElementById('btn-print').addEventListener('click', () => {
      window.print();
    });

    if (autoDownload) {
      setTimeout(() => {
        downloadPDF(pdfFilename);
      }, 600);
    }
  });
})();
