(() => {
  const NAV_GROUPS = [
    {
      label: 'LEARNING',
      items: [
        { id: 'home', label: 'Home', href: './index.html', icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>' },
        { id: 'learn', label: 'Learn', href: './learn.html', icon: '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v18H4.5A2.5 2.5 0 0 1 2 18.5v-13Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v18h7.5a2.5 2.5 0 0 0 2.5-2.5v-13Z"/>' },
        { id: 'explore', label: 'Explore', href: './explore.html', icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' },
        { id: 'notes', label: 'My Notes', href: './notes.html', icon: '<path d="M12 3 3 7.5 12 12l9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>' },
        { id: 'understand', label: 'Understand', href: './understand.html', icon: '<path d="m12 3 1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3Z"/>' },
        { id: 'pdf-notes', label: 'Module PDFs', href: './pdf-notes.html', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6M9.5 15.5 12 18l2.5-2.5"/>' },
        { id: 'resources', label: 'Resource Links', href: './resources.html', icon: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>' },
        { id: 'playlists', label: 'Video Playlists', href: './playlists.html', icon: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><polygon points="10 9 15 12 10 15 10 9"/>' }
      ]
    },
    {
      label: 'TOOLS',
      items: [
        { id: 'mentor', label: 'AI Quantum Mentor', href: './mentor.html', badge: 'NEW', icon: '<circle cx="12" cy="12" r="8"/>' },
        { id: 'lab', label: 'Quantum Lab', href: './lab.html', icon: '<path d="M9 3h6M10 3v5l-5.5 9.5A2 2 0 0 0 6.2 20h11.6a2 2 0 0 0 1.7-2.5L14 8V3"/>' },
        { id: 'practice', label: 'Practice', href: './practice.html', icon: '<path d="M12 20a8 8 0 1 0-8-8"/><path d="M12 12l4-4"/><circle cx="12" cy="12" r="1.5"/>' }
      ]
    },
    {
      label: 'YOUR SPACE',
      items: [
        { id: 'progress', label: 'Progress', href: './progress.html', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>' },
        { id: 'achievements', label: 'Achievements', href: './achievements.html', icon: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5"/>' },
        { id: 'profile', label: 'Profile', href: './profile.html', icon: '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>' },
        { id: 'settings', label: 'Settings', href: './settings.html', icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 0 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 0 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 0 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>' }
      ]
    }
  ];

  function ensureBackdrop() {
    let backdrop = document.getElementById('sidebar-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'sidebar-backdrop';
      backdrop.className = 'sidebar-backdrop';
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', () => {
        document.getElementById('app-sidebar')?.classList.remove('open');
        backdrop.classList.remove('open');
      });
    }
    return backdrop;
  }

  function renderSidebar() {
    const mount = document.getElementById('app-sidebar');
    if (!mount) return;
    ensureBackdrop();

    const activePage = document.body.dataset.page || 'home';
    const user = window.QAuth ? window.QAuth.getUser() : null;
    const state = window.QStore.load();
    const displayName = user ? user.displayName : state.displayName;
    const initial = (displayName || 'Q').charAt(0).toUpperCase();
    const subLabel = user ? 'VERIFIED ACCOUNT' : 'LOCAL PROFILE';

    mount.innerHTML = `
      <a href="./index.html" class="sidebar-brand">
        <span class="sidebar-brand-icon" aria-hidden="true">
          <svg viewBox="0 0 64 32" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round">
            <path d="M18 7c-5 0-9 4-9 9s4 9 9 9c5.8 0 9.4-5.2 14-9 4.6-3.8 8.2-9 14-9 5 0 9 4 9 9s-4 9-9 9c-5.8 0-9.4-5.2-14-9-4.6-3.8-8.2-9-14-9z"/>
          </svg>
        </span>
        <span class="sidebar-brand-text">Q—INFINITY</span>
      </a>
      <div class="sidebar-scroll">
        <div class="sidebar-universe-tag">YOUR UNIVERSE</div>
        ${NAV_GROUPS.map((group) => `
          <div class="sidebar-group">
            <div class="sidebar-group-label">${group.label}</div>
            <nav class="sidebar-nav">
              ${group.items.map((item) => `
                <a href="${item.href}" class="sidebar-link ${activePage === item.id ? 'active' : ''}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${item.icon}</svg>
                  <span>${item.label}</span>
                  ${item.badge ? `<span class="sidebar-badge">${item.badge}</span>` : ''}
                </a>
              `).join('')}
            </nav>
          </div>
        `).join('')}
      </div>
      <div class="sidebar-footer">
        <a href="./profile.html" class="sidebar-user-card">
          <span class="avatar-circle">${initial}</span>
          <div class="sidebar-user-meta">
            <div class="sidebar-user-name">${displayName}</div>
            <div class="sidebar-user-sub">${subLabel}</div>
          </div>
          <span aria-hidden="true" style="color: var(--text-muted); font-size: 11px;">▾</span>
        </a>
      </div>
    `;
  }

  document.addEventListener('DOMContentLoaded', renderSidebar);
  window.addEventListener('qstate:changed', renderSidebar);
  window.addEventListener('qauth:changed', renderSidebar);
})();
