import { getToken } from '../utils/token.js';

export const API = import.meta.env.VITE_API_URL || '';

export async function authFetch(path, options = {}) {
    const requestOptions = options || {};
    const token = getToken();
    requestOptions.headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    };
    const res = await fetch(API + path, requestOptions);
    if(res.status === 401) {
        throw new Error('UNAUTHORIZED');
    }
    return res;
}