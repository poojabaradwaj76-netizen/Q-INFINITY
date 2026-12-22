document.addEventListener('DOMContentLoaded', () => {
  function renderProfile() {
    const user = window.QAuth ? window.QAuth.getUser() : null;
    const state = window.QStore.load();

    const displayName = user ? user.displayName : state.displayName;
    const initial = (displayName || 'Q').charAt(0).toUpperCase();
    const lessonsDone = (state.completedLessons || []).length;

    document.getElementById('profile-avatar-large').textContent = initial;
    document.getElementById('profile-mode-pill').textContent = user ? 'VERIFIED ACCOUNT' : 'LOCAL PROFILE';
    document.getElementById('profile-display-name').textContent = displayName;
    document.getElementById('profile-role-text').textContent = user ? user.email : 'Quantum explorer';
    document.getElementById('profile-lessons-count').textContent = String(lessonsDone);

    document.getElementById('detail-display-name').textContent = displayName;
    document.getElementById('detail-learning-level').textContent = state.learningLevel || 'Beginner explorer';
    document.getElementById('detail-data-location').textContent = user
      ? 'Firebase Auth + MySQL synced'
      : 'Browser learning data';

    const descEl = document.getElementById('profile-space-desc');
    const triggerBtn = document.getElementById('profile-auth-trigger');

    if (user) {
      descEl.textContent = 'Your account is authenticated with Firebase and synced with Q-INFINITY.';
      triggerBtn.textContent = 'Sign out →';
      triggerBtn.onclick = async () => {
        await window.QAuth.signOut();
        window.QToast('Signed out');
      };
    } else {
      descEl.textContent = 'Your learning profile is local. Create an account when you want a secure sign-in.';
      triggerBtn.textContent = 'Create a secure account →';
      triggerBtn.onclick = () => window.QAuthModal?.open('signup');
    }
  }

  renderProfile();
  window.addEventListener('qstate:changed', renderProfile);
  window.addEventListener('qauth:changed', renderProfile);
});
