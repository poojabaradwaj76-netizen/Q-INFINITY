document.addEventListener('DOMContentLoaded', async () => {
  const sourcesGrid = document.getElementById('sources-grid');
  const linksCountBadge = document.getElementById('links-count-badge');
  const filterWrap = document.getElementById('resource-level-filters');

  let sourceLinks = [];
  let activeLevel = 'all';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function safeUrl(raw) {
    try {
      const u = new URL(raw);
      if (u.protocol === 'https:' || u.protocol === 'http:') return u.toString();
    } catch {
      // Invalid URL
    }
    return '#';
  }

  function render() {
    if (!sourcesGrid) return;
    const sources = sourceLinks.filter((item) => activeLevel === 'all' || item.level === activeLevel);
    if (linksCountBadge) {
      linksCountBadge.textContent = `${sources.length} RESOURCE LINK${sources.length === 1 ? '' : 'S'}`;
    }

    sourcesGrid.innerHTML = sources.length
      ? sources
          .map(
            (s) => `
              <article class="card source-card">
                <div style="display:flex;flex-direction:column;gap:6px;">
                  <div class="module-note-head">
                    <span class="micro-label">${escapeHtml(s.category)}</span>
                    <span class="pill-badge">${escapeHtml(s.level)}</span>
                  </div>
                  <h3 class="source-card-title">${escapeHtml(s.title)}</h3>
                  <p class="source-card-desc">${escapeHtml(s.description)}</p>
                </div>
                <div class="playlist-actions">
                  <a href="${safeUrl(s.url)}" target="_blank" rel="noopener noreferrer" class="inline-link">Visit source ↗</a>
                </div>
              </article>
            `
          )
          .join('')
      : `<p class="helper-caption">No resource links match this level filter.</p>`;
  }

  filterWrap?.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLevel = btn.dataset.filter;
      filterWrap.querySelectorAll('[data-filter]').forEach((b) => {
        b.classList.toggle('active', b.dataset.filter === activeLevel);
      });
      render();
    });
  });

  try {
    const res = await window.QApi.get('/content/resources');
    sourceLinks = Array.isArray(res.sourceLinks) ? res.sourceLinks : [];
  } catch {
    window.QToast('Unable to load resource links right now.');
  }

  render();
});
