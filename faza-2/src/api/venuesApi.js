import {authFetch} from './api.js';

export async function getVenues() {
    const response = await authFetch('/api/venues');
    if(!response.ok) {
        throw new Error('Failed to fetch venues');
    }
    return await response.json();
}


export async function createVenue (payload){
    const response = await authFetch('/api/venues', {
        method : 'POST',
        body : JSON.stringify(payload)
    });
    if(!response.ok) {
        throw new Error('Failed to fetch venues');
    }
}

export async function updateVenue(venueId, payload){
    const response  = await authFetch('/api/venues/ ' + venueId, {
        method : 'PUT',
        body : JSON.stringify(payload)
    });
    if(!response.ok) {
        throw new Error('Failed to fetch venues');
    }
}

export async function deleteVenue(venueId) {
    const response = await authFetch('/api/venues/' + venueId, {
        method: 'DELETE'
    });
    if(!response.ok) {
        throw new Error('Failed to fetch venues');
    }
}