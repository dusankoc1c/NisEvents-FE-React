import { getToken } from '../utils/token.js';

export const API = import.meta.env.VITE_API_URL || '';

export async function authFetch(path, options) {
  const requestOptions = options || {};
  const token = getToken();
  const headers = { 'Authorization': 'Bearer ' + token };

  // 
  if (!(requestOptions.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  requestOptions.headers = headers;

  const response = await fetch(API + path, requestOptions);

  // Spring Security vraća 403 i za istekao/nevažeći token (ne samo za pravo "nemaš pristup"),
  // pa oba statusa tretiramo kao da je sesija istekla.
  if (response.status === 401 || response.status === 403) {
    throw new Error('UNAUTHORIZED');
  }

  return response;
}

export function buildImageUrl(imageUrl) {
  if (!imageUrl) {
    return '';
  }

  if (imageUrl.startsWith('http')) {
    return imageUrl;
  }

  return API + imageUrl;
}

export async function publicFetch(path) {
  return await fetch(API + path);
}