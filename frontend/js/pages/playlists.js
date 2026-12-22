document.addEventListener('DOMContentLoaded', async () => {
  const playlistsGrid = document.getElementById('playlists-grid');
  const filterWrap = document.getElementById('playlist-level-filters');
  const countBadge = document.getElementById('playlists-count-badge');

  let playlists = [];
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
    if (!playlistsGrid) return;
    const filtered = playlists.filter((p) => activeLevel === 'all' || p.level === activeLevel);
    if (countBadge) {
      countBadge.textContent = `${filtered.length} PLAYLIST${filtered.length === 1 ? '' : 'S'}`;
    }

    playlistsGrid.innerHTML = filtered.length
      ? filtered
          .map((p) => {
            const pid = /^[a-zA-Z0-9_-]{10,}$/.test(String(p.playlistId || '')) ? p.playlistId : '';
            const embedBlock = pid
              ? `<div class="playlist-embed-wrap">
                   <iframe
                     src="https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(pid)}"
                     title="${escapeHtml(p.title)} YouTube playlist"
                     loading="lazy"
                     referrerpolicy="strict-origin-when-cross-origin"
                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                     allowfullscreen
                   ></iframe>
                 </div>`
              : `<div class="playlist-embed-placeholder">
                   <span class="micro-label">EXTERNAL COURSE PORTAL</span>
                   <p class="helper-caption">Open directly to browse all lectures, lab notebooks, and playlists.</p>
                 </div>`;

            return `
              <article class="card playlist-card">
                <div class="playlist-card-body">
                  ${embedBlock}
                  <div class="module-note-head">
                    <span class="pill-badge">${escapeHtml(p.level)}</span>
                    <span class="micro-label">${escapeHtml(p.duration)}</span>
                  </div>
                  <h3 class="playlist-title">${escapeHtml(p.title)}</h3>
                  <div class="playlist-provider">${escapeHtml(p.provider)}</div>
                  <p class="playlist-desc">${escapeHtml(p.description)}</p>
                  <div class="playlist-topics">${(p.topics || []).map((t) => escapeHtml(t)).join(' · ')}</div>
                </div>
                <div class="playlist-actions">
                  <a href="${safeUrl(p.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn-link-subtle">Source site ↗</a>
                  <a href="${safeUrl(p.url)}" target="_blank" rel="noopener noreferrer" class="inline-link">Watch on YouTube ↗</a>
                </div>
              </article>
            `;
          })
          .join('')
      : `<p class="helper-caption">No playlists match this level filter.</p>`;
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
    playlists = Array.isArray(res.playlists) ? res.playlists : [];
  } catch {
    window.QToast('Unable to load video playlists right now.');
  }

  render();
});
