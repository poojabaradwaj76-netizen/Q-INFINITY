window.QAuth = (() => {
  let currentUser = null;
  let firebaseAuth = null;
  let sdkLoaded = false;
  const listeners = new Set();

  function notify() {
    listeners.forEach((cb) => cb(currentUser));
    window.dispatchEvent(new CustomEvent('qauth:changed', { detail: currentUser }));
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function init() {
    if (sdkLoaded) return;
    sdkLoaded = true;

    try {
      await loadScript(window.Q_CONFIG.FIREBASE_PUBLIC_CONFIG_PATH).catch(() => {});
      let fbConfig = window.Q_FIREBASE_CONFIG;

      if (!fbConfig || !fbConfig.apiKey || fbConfig.apiKey === 'YOUR_FIREBASE_API_KEY') {
        try {
          const remote = await window.QApi.get('/firebase-public-config');
          if (remote.configured && remote.config) {
            fbConfig = remote.config;
          }
        } catch {
          // Offline or unconfigured
        }
      }

      if (!fbConfig || !fbConfig.apiKey || fbConfig.apiKey === 'YOUR_FIREBASE_API_KEY') {
        notify();
        return;
      }

      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js');

      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(fbConfig);
      }

      firebaseAuth = window.firebase.auth();
      firebaseAuth.onAuthStateChanged(async (user) => {
        currentUser = user
          ? {
              uid: user.uid,
              email: user.email,
              displayName: user.displayName || user.email.split('@')[0],
              isLocal: false
            }
          : null;

        if (currentUser) {
          window.QStore.update((s) => {
            s.displayName = currentUser.displayName;
          });
          try {
            await window.QApi.post('/auth/sync', {
              displayName: currentUser.displayName,
              email: currentUser.email
            });
          } catch {
            // Backend sync optional
          }
        }
        notify();
      });
    } catch {
      notify();
    }
  }

  async function signUp(email, password, displayName) {
    if (!firebaseAuth) {
      throw new Error('Configure your Firebase Web keys in firebase/firebase-config.js or .env to enable cloud sign-up.');
    }
    const cred = await firebaseAuth.createUserWithEmailAndPassword(email, password);
    if (displayName) {
      await cred.user.updateProfile({ displayName });
    }
    currentUser = {
      uid: cred.user.uid,
      email: cred.user.email,
      displayName: displayName || cred.user.email.split('@')[0],
      isLocal: false
    };
    window.QStore.update((s) => {
      s.displayName = currentUser.displayName;
    });
    notify();
    return currentUser;
  }

  async function signIn(email, password) {
    if (!firebaseAuth) {
      throw new Error('Configure your Firebase Web keys in firebase/firebase-config.js or .env to enable cloud sign-in.');
    }
    const cred = await firebaseAuth.signInWithEmailAndPassword(email, password);
    return cred.user;
  }

  async function signOut() {
    if (firebaseAuth) {
      await firebaseAuth.signOut();
    }
    currentUser = null;
    notify();
  }

  async function getIdToken() {
    if (!firebaseAuth || !firebaseAuth.currentUser) return null;
    return firebaseAuth.currentUser.getIdToken();
  }

  function getUser() {
    return currentUser;
  }

  function isFirebaseReady() {
    return Boolean(firebaseAuth);
  }

  function onChange(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  }

  init();

  return {
    signUp,
    signIn,
    signOut,
    getIdToken,
    getUser,
    isFirebaseReady,
    onChange
  };
})();
