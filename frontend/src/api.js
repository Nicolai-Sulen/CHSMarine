import axios from 'axios';

const api = axios.create({ baseURL: '/api', timeout: 8000 });

export async function sendContact(formData) {
  const response = await api.post('/contact', formData);
  return response.data;
}

export default api;
