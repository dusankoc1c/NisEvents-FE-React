import {authFetch} from './api.js';

export async function getVenues() {
    const response = await authFetch('/api/venues');
    if(!response.ok) {
        throw new Error('Failed to fetch venues');
    }
    return await response.json();
}
