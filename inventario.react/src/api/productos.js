const API_BASE = import.meta.env.VITE_API_URL ?? 'https://localhost:7243';
const ENDPOINT = `${API_BASE}/api/Products`;

async function manejarRespuesta(respuesta) {
  if (!respuesta.ok) {
    let mensaje = `Error HTTP ${respuesta.status}`;
    try {
      const cuerpo = await respuesta.json();
      if (cuerpo?.errors) {
        const detalles = Object.values(cuerpo.errors).flat().join(' · ');
        mensaje += `: ${detalles}`;
      } else if (cuerpo?.title) {
        mensaje += `: ${cuerpo.title}`;
      }
    } catch {
      // sin cuerpo JSON
    }
    throw new Error(mensaje);
  }
  // 204 No Content
  if (respuesta.status === 204) return null;
  return respuesta.json();
}

export function listarProductos() {
  return fetch(ENDPOINT).then(manejarRespuesta);
}

export function obtenerProducto(id) {
  return fetch(`${ENDPOINT}/${id}`).then(manejarRespuesta);
}

export function crearProducto(producto) {
  return fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto)
  }).then(manejarRespuesta);
}

export function actualizarProducto(id, producto) {
  return fetch(`${ENDPOINT}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...producto, id })
  }).then(manejarRespuesta);
}

export function eliminarProducto(id) {
  return fetch(`${ENDPOINT}/${id}`, { method: 'DELETE' }).then(manejarRespuesta);
}
