const API_URL = "http://localhost:8080/api/transportistas";

function getToken() {
  return localStorage.getItem("token");
}

async function handleResponse(res) {
  const text = await res.text();

  if (!res.ok) {
    console.error("Error en petición:", res.status, text);
    throw new Error(`Error ${res.status}: ${text}`);
  }

  // si hay texto y es JSON, lo parseamos; si no, devolvemos []
  if (!text) return [];
  try {
    return JSON.parse(text);
  } catch (e) {
    console.error("No se pudo parsear JSON:", text);
    throw e;
  }
}

export async function listarCouriers() {
  const res = await fetch(API_URL, {
    headers: {
      "Authorization": `Bearer ${getToken()}`,
      "Content-Type": "application/json",
    },
  });
  return handleResponse(res);
}

export async function crearCourier(data) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${getToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function actualizarCourier(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Authorization": `Bearer ${getToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function eliminarCourier(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${getToken()}`,
    },
  });
  return handleResponse(res);
}
