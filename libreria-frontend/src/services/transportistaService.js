const API_URL = "http://localhost:8080/api/transportistas";

export async function listarTransportistas() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function obtenerTransportista(id) {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
}

export async function crearTransportista(data) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function actualizarTransportista(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function eliminarTransportista(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
}
