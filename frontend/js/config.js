window.Q_CONFIG = {
  API_BASE_URL:
    window.location.protocol === 'file:'
      ? 'http://localhost:3000/api'
      : '/api',
  FIREBASE_PUBLIC_CONFIG_PATH: '/firebase/firebase-config.js',
  STORAGE_KEY: 'q_infinity_state_v1',
  SPACE_ID_KEY: 'q_infinity_space_id_v1'
};
