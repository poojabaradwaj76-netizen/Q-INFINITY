window.QApi = (() => {
  function getSpaceId() {
    let id = localStorage.getItem(window.Q_CONFIG.SPACE_ID_KEY);
    if (!id) {
      id = `space-${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(window.Q_CONFIG.SPACE_ID_KEY, id);
    }
    return id;
  }

  async function request(endpoint, options = {}) {
    const url = `${window.Q_CONFIG.API_BASE_URL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      'X-Space-Id': getSpaceId(),
      ...(options.headers || {})
    };

    if (window.QAuth && typeof window.QAuth.getIdToken === 'function') {
      const token = await window.QAuth.getIdToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    }

    const response = await fetch(url, {
      ...options,
      headers
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.message || data.error || `Request failed (${response.status})`);
    }
    return data;
  }

  return {
    getSpaceId,
    get: (endpoint) => request(endpoint, { method: 'GET' }),
    post: (endpoint, body) => request(endpoint, { method: 'POST', body: JSON.stringify(body) }),
    put: (endpoint, body) => request(endpoint, { method: 'PUT', body: JSON.stringify(body) }),
    del: (endpoint) => request(endpoint, { method: 'DELETE' })
  };
})();
