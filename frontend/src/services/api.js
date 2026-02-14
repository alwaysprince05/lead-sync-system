import axios from 'axios';

const API_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL)
  ? import.meta.env.VITE_API_BASE_URL
  : '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Fetch leads from external API
 */
export const fetchLeads = async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/users');
  return response.data.map(user => ({
    name: user.name,
    email: user.email,
    phone: user.phone
  }));
};

/**
 * Create a new note for a lead
 */
export const createNote = async (leadEmail, note, generateSummary = false, summary = null) => {
  const payload = { leadEmail, note, generateSummary };
  if (summary && typeof summary === 'string' && summary.trim()) {
    payload.summary = summary.trim();
  }
  const response = await api.post('/notes', payload);
  return response.data;
};

/**
 * Get all notes for a specific lead
 */
export const getNotesByEmail = async (email) => {
  const response = await api.get(`/notes/${email}`);
  return response.data;
};

/**
 * Generate AI summary for note text
 */
export const generateSummary = async (note) => {
  const response = await api.post('/notes/summary', { note });
  return response.data.data;
};

export default api;
