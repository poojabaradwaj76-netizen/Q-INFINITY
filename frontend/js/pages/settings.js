document.addEventListener('DOMContentLoaded', () => {
  const nameInput = document.getElementById('pref-display-name');
  const saveNameBtn = document.getElementById('save-display-name-btn');
  const reduceMotionCb = document.getElementById('pref-reduce-motion');
  const remindersCb = document.getElementById('pref-reminders');
  const exportBtn = document.getElementById('export-data-btn');
  const resetBtn = document.getElementById('reset-local-btn');
  const themeDarkBtn = document.getElementById('theme-dark-btn');
  const themeLightBtn = document.getElementById('theme-light-btn');

  const signedOutBox = document.getElementById('settings-signed-out-actions');
  const signedInBox = document.getElementById('settings-signed-in-actions');
  const userEmailBadge = document.getElementById('settings-user-email');

  function syncUI() {
    const state = window.QStore.load();
    const user = window.QAuth ? window.QAuth.getUser() : null;

    if (nameInput) nameInput.value = user ? user.displayName : state.displayName;
    if (reduceMotionCb) reduceMotionCb.checked = Boolean(state.preferences.reduceMotion);
    if (remindersCb) remindersCb.checked = Boolean(state.preferences.learningReminders);

    const activeTheme = window.QStore.getTheme ? window.QStore.getTheme() : 'dark';
    if (themeDarkBtn && themeLightBtn) {
      themeDarkBtn.className = `btn btn-sm ${activeTheme === 'dark' ? 'btn-primary-pill' : 'btn-ghost'}`;
      themeLightBtn.className = `btn btn-sm ${activeTheme === 'light' ? 'btn-primary-pill' : 'btn-ghost'}`;
    }

    if (user) {
      signedOutBox.classList.add('hidden');
      signedInBox.classList.remove('hidden');
      userEmailBadge.textContent = user.email;
    } else {
      signedOutBox.classList.remove('hidden');
      signedInBox.classList.add('hidden');
    }
  }

  async function persistPreferences(patch) {
    window.QStore.update((s) => {
      if (patch.displayName !== undefined) s.displayName = patch.displayName;
      if (patch.reduceMotion !== undefined) s.preferences.reduceMotion = patch.reduceMotion;
      if (patch.learningReminders !== undefined) s.preferences.learningReminders = patch.learningReminders;
    });
    window.QStore.applyPreferences();
    try {
      await window.QApi.put('/auth/preferences', patch);
    } catch {
      // Local preferences still saved
    }
  }

  saveNameBtn?.addEventListener('click', async () => {
    const nextName = nameInput.value.trim() || 'Curious learner';
    await persistPreferences({ displayName: nextName });
    window.QToast('Display name saved');
  });

  reduceMotionCb?.addEventListener('change', async (e) => {
    await persistPreferences({ reduceMotion: e.target.checked });
    window.QToast(e.target.checked ? 'Reduced motion enabled' : 'Standard motion enabled');
  });

  remindersCb?.addEventListener('change', async (e) => {
    await persistPreferences({ learningReminders: e.target.checked });
    window.QToast('Reminder preference updated');
  });

  exportBtn?.addEventListener('click', () => {
    const data = window.QStore.load();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'q-infinity-learning-data.json';
    a.click();
    URL.revokeObjectURL(url);
    window.QToast('Exported learning data JSON');
  });

  resetBtn?.addEventListener('click', () => {
    window.QStore.reset();
    syncUI();
    window.QToast('Local progress reset');
  });

  document.getElementById('open-signin-btn')?.addEventListener('click', () => window.QAuthModal?.open('signin'));
  document.getElementById('open-signup-btn')?.addEventListener('click', () => window.QAuthModal?.open('signup'));
  document.getElementById('settings-signout-btn')?.addEventListener('click', async () => {
    await window.QAuth.signOut();
    syncUI();
    window.QToast('Signed out');
  });

  document.querySelectorAll('.settings-nav-item').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.settings-nav-item').forEach((n) => n.classList.remove('active'));
      link.classList.add('active');
    });
  });

  themeDarkBtn?.addEventListener('click', () => {
    window.QStore.setTheme('dark');
    syncUI();
    window.QToast('Switched to Dark mode');
  });

  themeLightBtn?.addEventListener('click', () => {
    window.QStore.setTheme('light');
    syncUI();
    window.QToast('Switched to Light mode');
  });

  syncUI();
  window.addEventListener('qauth:changed', syncUI);
  window.addEventListener('qtheme:changed', syncUI);
});
