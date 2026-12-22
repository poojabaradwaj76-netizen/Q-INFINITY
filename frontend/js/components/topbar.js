(() => {
  function renderTopbar() {
    const mount = document.getElementById('app-topbar');
    if (!mount) return;

    const crumb = document.body.dataset.breadcrumb || 'Home';
    const user = window.QAuth ? window.QAuth.getUser() : null;
    const state = window.QStore.load();
    const displayName = user ? user.displayName : state.displayName;
    const initial = (displayName || 'Q').charAt(0).toUpperCase();
    const spaceLabel = user ? 'CLOUD SPACE' : 'LOCAL SPACE';
    const theme = window.QStore.getTheme ? window.QStore.getTheme() : 'dark';
    const isLight = theme === 'light';

    mount.innerHTML = `
      <div class="topbar-left">
        <button id="mobile-menu-btn" type="button" class="mobile-menu-btn" aria-label="Toggle navigation">☰</button>
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <span class="breadcrumb-root">YOUR UNIVERSE</span>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">${crumb}</span>
        </nav>
      </div>
      <div class="topbar-right">
        <button id="theme-toggle-btn" type="button" class="theme-toggle-btn" aria-label="Switch to ${isLight ? 'dark' : 'light'} mode" title="Switch to ${isLight ? 'Dark' : 'Light'} mode">
          <span aria-hidden="true">${isLight ? '☾' : '☀'}</span>
          <span>${isLight ? 'Dark' : 'Light'}</span>
        </button>
        <button id="topbar-space-pill" type="button" class="space-status-pill" title="Account & space status">
          <span class="eyebrow-dot"></span>
          <span>${spaceLabel}</span>
        </button>
        <a href="./profile.html" class="avatar-circle" title="${displayName}">${initial}</a>
      </div>
    `;

    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      document.getElementById('app-sidebar')?.classList.toggle('open');
      document.getElementById('sidebar-backdrop')?.classList.toggle('open');
    });

    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      if (window.QStore?.toggleTheme) {
        const next = window.QStore.toggleTheme();
        if (window.QToast) window.QToast(`Switched to ${next === 'light' ? 'Light' : 'Dark'} mode`);
      }
    });

    document.getElementById('topbar-space-pill')?.addEventListener('click', () => {
      if (user) {
        window.location.href = './profile.html';
      } else if (window.QAuthModal) {
        window.QAuthModal.open('signin');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', renderTopbar);
  window.addEventListener('qstate:changed', renderTopbar);
  window.addEventListener('qauth:changed', renderTopbar);
  window.addEventListener('qtheme:changed', renderTopbar);
})();
