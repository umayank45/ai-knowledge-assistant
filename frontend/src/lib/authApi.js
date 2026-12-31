const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers ?? {}),
      },
    });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running and try again.');
  }

  let body = null;
  try {
    body = await response.json();
  } catch {
    // An empty or non-JSON response will use the status-based fallback below.
  }

  if (!response.ok) {
    const fieldMessage = body?.fieldErrors
      ? Object.values(body.fieldErrors)[0]
      : null;
    const fallback = response.status >= 500
      ? 'The server could not complete the request. Please try again.'
      : 'The request could not be completed.';
    const error = new Error(fieldMessage || body?.message || fallback);
    error.status = response.status;
    throw error;
  }

  return body;
}

export function registerAccount({ fullName, email, password }) {
  return request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ fullName, email, password }),
  });
}

export async function loginAccount({ email, password, rememberMe }) {
  const result = await request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, rememberMe }),
  });
  return result.user;
}

export function getCurrentUser() {
  return request('/api/auth/me');
}

export function logout() {
  return request('/api/auth/logout', { method: 'POST' });
}
