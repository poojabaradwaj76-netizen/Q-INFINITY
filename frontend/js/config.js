(() => {
  const isFile = window.location.protocol === 'file:';
  const isLocalStatic =
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') &&
    window.location.port !== '' &&
    window.location.port !== '3000';

  window.Q_CONFIG = {
    API_BASE_URL: isFile || isLocalStatic ? 'http://localhost:3000/api' : '/api',
    FIREBASE_PUBLIC_CONFIG_PATH: '/firebase/firebase-config.js',
    STORAGE_KEY: 'q_infinity_state_v1',
    SPACE_ID_KEY: 'q_infinity_space_id_v1'
  };
})();
