import { API } from './api.js';

export async function loginRequest(username, password) {
  const response = await fetch(API + '/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: username, password: password })
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('INVALID_CREDENTIALS');
  }

  if (!response.ok) {
    throw new Error('SERVER_ERROR');
  }

  const data = await response.json();
  return data.token;
}