const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

async function parseJsonSafe(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function obtenerReservas() {
  const response = await fetch(`${API_URL}/reservas`, {
    method: 'GET',
    headers: {
      Accept: 'application/json'
    }
  });
  const data = await parseJsonSafe(response);
  if (!response.ok) {
    throw new Error(data?.error || 'No se pudieron cargar las reservas.');
  }
  return Array.isArray(data) ? data : [];
}

export async function crearReserva(reserva) {
  const response = await fetch(`${API_URL}/reservas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(reserva)
  });
  const data = await parseJsonSafe(response);
  if (!response.ok) {
    throw new Error(data?.error || 'No se pudo registrar la reserva.');
  }
  return data;
}
