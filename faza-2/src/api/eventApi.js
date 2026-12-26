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

export async function getEventById(eventData) {
    const response = await authFetch(`/api/events/${eventData}`);
    if(!response.ok) {
        throw new Error('Failed to fetch event');
    }
    return await response.json();
}

export async function createEvent(eventData) {
    const response = await authFetch('/api/events', {
        method: 'POST',
        body: JSON.stringify(eventData)
    });
    if(!response.ok) {
        throw new Error('Failed to create event');
    }
    return await response.json();
}

export async function updateEvent(eventId, eventData) {
    const response = await authFetch(`/api/events/${eventId}`, {
        method: 'PUT',
        body: JSON.stringify(eventData)
    });
    if(!response.ok) {
        throw new Error('Failed to update event');
    }
    return await response.json();
}

export async function uploadEventImage(eventId, imageFile) {
    const formData = new FormData();
    formData.append('image', imageFile);

    const response = await authFetch(`/api/events/${eventId}/image`, {
        method: 'POST',
        body: formData
    });

    if(!response.ok) {
        // Poseban tip greške: događaj je već sačuvan, samo slika nije otpremljena
        // (EventFormPage ovo prepoznaje i ne dozvoljava duplo kreiranje istog događaja).
        throw new Error('IMAGE_ERROR');
    }
}