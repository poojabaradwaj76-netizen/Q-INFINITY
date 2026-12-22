(() => {
  window.QToast = function showToast(message) {
    document.querySelector('.toast')?.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  };

  window.QAuthModal = (() => {
    let mode = 'signin';

    function close() {
      const root = document.getElementById('auth-modal-root');
      if (root) root.innerHTML = '';
    }

    function open(initialMode = 'signin') {
      mode = initialMode;
      render();
    }

    function render() {
      const root = document.getElementById('auth-modal-root');
      if (!root) return;

      root.innerHTML = `
        <div class="modal-overlay" id="auth-overlay">
          <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
            <div class="modal-header">
              <div>
                <div class="micro-label">Q-INFINITY ACCOUNT</div>
                <h2 id="auth-modal-title" class="section-heading">
                  ${mode === 'signin' ? 'Sign in to your universe' : 'Create your account'}
                </h2>
              </div>
              <button type="button" class="modal-close" id="auth-close-btn" aria-label="Close">✕</button>
            </div>

            <div class="modal-tabs">
              <button type="button" class="modal-tab ${mode === 'signin' ? 'active' : ''}" data-auth-tab="signin">Sign in</button>
              <button type="button" class="modal-tab ${mode === 'signup' ? 'active' : ''}" data-auth-tab="signup">Create account</button>
            </div>

            <form id="auth-modal-form" class="note-form">
              ${mode === 'signup' ? `
                <div class="form-field">
                  <label for="auth-name" class="micro-label">DISPLAY NAME</label>
                  <input id="auth-name" type="text" class="input-control" placeholder="Curious learner" required />
                </div>
              ` : ''}
              <div class="form-field">
                <label for="auth-email" class="micro-label">EMAIL</label>
                <input id="auth-email" type="email" class="input-control" placeholder="you@example.com" required />
              </div>
              <div class="form-field">
                <label for="auth-password" class="micro-label">PASSWORD</label>
                <input id="auth-password" type="password" class="input-control" placeholder="Minimum 6 characters" minlength="6" required />
              </div>
              <div id="auth-modal-error" class="auth-error hidden"></div>
              <button type="submit" class="btn btn-primary-pill btn-full">
                ${mode === 'signin' ? 'Sign in →' : 'Create account →'}
              </button>
            </form>
          </div>
        </div>
      `;

      document.getElementById('auth-close-btn')?.addEventListener('click', close);
      document.getElementById('auth-overlay')?.addEventListener('click', (e) => {
        if (e.target.id === 'auth-overlay') close();
      });

      root.querySelectorAll('[data-auth-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          mode = btn.dataset.authTab;
          render();
        });
      });

      document.getElementById('auth-modal-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const errBox = document.getElementById('auth-modal-error');
        const email = document.getElementById('auth-email').value.trim();
        const password = document.getElementById('auth-password').value;
        const name = document.getElementById('auth-name')?.value.trim();

        errBox.classList.add('hidden');
        try {
          if (mode === 'signin') {
            await window.QAuth.signIn(email, password);
            window.QToast('Signed in successfully');
          } else {
            await window.QAuth.signUp(email, password, name);
            window.QToast('Account created and synced');
          }
          close();
        } catch (err) {
          errBox.textContent = err.message;
          errBox.classList.remove('hidden');
        }
      });
    }

    return { open, close };
  })();
})();
