const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1/citas';

async function request(path = '', options = {}) {

  const token = sessionStorage.getItem('token');

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    },
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || `Error HTTP ${response.status}`);
  }

  return response.status === 204 ? null : response.json();
}

export const citasService = {
  listar: () => request(),
  buscar: (id) => request(`/${id}`),
  crear: (cita) => request('', { method: 'POST', body: JSON.stringify(cita) }),
  actualizar: (id, cita) => request(`/${id}`, { method: 'PUT', body: JSON.stringify(cita) }),
  eliminar: (id) => request(`/${id}`, { method: 'DELETE' }),
};