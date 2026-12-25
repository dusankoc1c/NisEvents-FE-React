import { publicFetch } from './api.js';

async function getJson(path) {
  const response = await publicFetch(path);

  if (!response.ok) {
    throw new Error('SERVER_ERROR');
  }

  return await response.json();
}

export async function getPublicEvents() {
  return await getJson('/api/events');
}

export async function getPublicFeaturedEvents() {
  return await getJson('/api/events/featured');
}

export async function getPublicCategories() {
  return await getJson('/api/categories');
}

export async function getPublicVenues() {
  return await getJson('/api/venues');
}

export async function getPublicEvent(eventId) {
  return await getJson('/api/events/' + eventId);
}