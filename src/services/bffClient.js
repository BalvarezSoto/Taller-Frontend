import axios from 'axios';

const BFF_BASE_URL =
  import.meta.env.VITE_BFF_API_URL || 'http://localhost:3000/api';

/**
 * Cliente HTTP exclusivo hacia la capa Backend for Frontend (BFF).
 * Regla arquitectónica: El frontend jamás consulta la API pública externa directamente.
 */
const httpClient = axios.create({
  baseURL: BFF_BASE_URL,
  timeout: 8000,
  headers: {
    Accept: 'application/json',
  },
});

export async function fetchHolidaysFromBff({ simulateFallback = false } = {}) {
  const params = simulateFallback ? { fallback: 'true' } : undefined;
  const response = await httpClient.get('/holidays', { params });
  return response.data;
}
