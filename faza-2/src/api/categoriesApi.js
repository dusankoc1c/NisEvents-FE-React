import { authFetch } from '../api/api.js';

export async function getCategories() {
    const response = await authFetch('/api/categories');
    if(response.ok) {
        return await response.json();
    }
    throw new Error('Failed to fetch categories');
}