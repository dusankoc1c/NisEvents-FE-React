import {authFetch} from './api.js';

export async function getEvents() {
    const response = await authFetch('/api/events');
    if(!response.ok) {
        throw new Error('Failed to fetch events');
    }
    return await response.json();
}

export async function deleteEvent(eventId) {
    const response = await authFetch(`/api/events/${eventId}`, {
        method: 'DELETE'
    });
    if(!response.ok) {
        throw new Error('Failed to delete event');
    }
}