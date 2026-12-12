import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
})

export function despertarServidor() {
  fetch(API_URL).catch(() => {})
}

// Mensaje de error que envía la API, o uno genérico si no hay.
export function mensajeError(err, porDefecto) {
  return err?.response?.data?.error ?? porDefecto
}

export default api
