import { createContext, useContext, useEffect, useState } from "react";

const CarritoContext = createContext();
export const useCarrito = () => useContext(CarritoContext);

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);
  const [usuarioId, setUsuarioId] = useState(() => localStorage.getItem("usuarioId"));
  const [carritoId, setCarritoId] = useState(null);

  // 🔹 Detectar cambios de sesión (login / logout)
  useEffect(() => {
    const actualizarUsuario = () => {
      const nuevoId = localStorage.getItem("usuarioId");
      setUsuarioId(nuevoId);
    };

    window.addEventListener("storage", actualizarUsuario);

    const interval = setInterval(() => {
      const nuevoId = localStorage.getItem("usuarioId");
      if (nuevoId !== usuarioId) setUsuarioId(nuevoId);
    }, 1000);

    return () => {
      window.removeEventListener("storage", actualizarUsuario);
      clearInterval(interval);
    };
  }, [usuarioId]);

  // 🔹 Cargar carrito desde backend
  const cargarCarrito = async () => {
    if (!usuarioId) {
      setCarrito([]);
      setCarritoId(null);
      return;
    }

    try {
      const res = await fetch(`http://localhost:8080/api/carritos/${usuarioId}`);
      if (res.ok) {
        const data = await res.json();
        setCarritoId(data.id);

        const itemsRes = await fetch(`http://localhost:8080/api/carritos/${data.id}/items`);
        if (!itemsRes.ok) throw new Error("Error al obtener items del carrito");
        const items = await itemsRes.json();

        setCarrito(
          items.map((i) => ({
            id: i.producto.id,
            titulo: i.producto.titulo,
            autor: i.producto.autor,
            imagen: i.producto.imagen
              ? i.producto.imagen.startsWith("http")
                ? i.producto.imagen
                : `http://localhost:8080/${i.producto.imagen.replace(/^\/+/, "")}`
              : "https://via.placeholder.com/100x100?text=Sin+imagen",
            precio: i.precioUnitario,
            moneda: i.moneda,
            cantidad: i.cantidad,
          }))
        );
      } else {
        setCarrito([]);
        setCarritoId(null);
      }
    } catch (err) {
      console.error("Error al cargar carrito:", err);
    }
  };

  useEffect(() => {
    cargarCarrito();
  }, [usuarioId]);

  // 🔹 Agregar producto
  const agregarAlCarrito = async (producto, cantidad = 1) => {
    if (!usuarioId) {
      alert("Debes iniciar sesión para agregar productos.");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:8080/api/carritos/usuario/${usuarioId}/agregar/${producto.id}?cantidad=${cantidad}`,
        { method: "POST" }
      );
      if (!res.ok) throw new Error("Error al agregar producto al carrito");
      await cargarCarrito();
    } catch (err) {
      console.error(err);
      alert("❌ No se pudo agregar el producto al carrito.");
    }
  };

  // 🔹 Eliminar producto del carrito
  const eliminarDelCarrito = async (productoId) => {
    if (!carritoId) return;
    try {
      const res = await fetch(
        `http://localhost:8080/api/carritos/${carritoId}/eliminar/${productoId}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Error al eliminar producto");
      await cargarCarrito();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Vaciar carrito
  const vaciarCarrito = async () => {
    if (!carritoId) return;
    try {
      const res = await fetch(`http://localhost:8080/api/carritos/${carritoId}/vaciar`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Error al vaciar carrito");
      setCarrito([]);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Calcular total
  const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

  // 🔹 Realizar compra (recibe método de pago y envío)
  const realizarCompra = async (metodoPago = "TARJETA_CREDITO", metodoEnvio = "DELIVERY") => {
  try {
    // ✅ Validar que el usuario esté logueado
    if (!usuarioId) {
      alert("⚠️ Debes iniciar sesión para realizar una compra.");
      window.location.href = "/login";
      return;
    }

    const url = `http://localhost:8080/api/pedidos/crear-desde-carrito/${usuarioId}?proveedorPago=${metodoPago}&metodoEnvio=${metodoEnvio}`;

    const res = await fetch(url, { method: "POST" });

    // Detectar error HTTP
    if (!res.ok) {
      const txt = await res.text();
      console.error("❌ Backend devolvió un error:", txt);
      alert("❌ Error al crear el pedido:\n" + txt);
      return;
    }

    // Detectar si NO ES JSON
    const contentType = res.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      const txt = await res.text();
      console.error("❌ La respuesta NO es JSON:", txt);
      alert("❌ El servidor devolvió algo inesperado.");
      return;
    }

    // OK → parsear JSON
    const pedido = await res.json();

    alert(`✅ Pedido creado correctamente: ${pedido.numeroPedido}`);
    await vaciarCarrito();
    await cargarCarrito();

    // NO forzar recarga de página - usar navegación de React
    // La navegación se maneja desde el componente que llama a esta función

  } catch (err) {
    console.error(err);
    alert("❌ No se pudo procesar la compra.");
  }
};


  // 🔹 Cerrar sesión
  const cerrarSesion = () => {
    localStorage.removeItem("usuarioId");
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    setUsuarioId(null);
    setCarrito([]);
    setCarritoId(null);
  };

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        eliminarDelCarrito,
        vaciarCarrito,
        total,
        realizarCompra,
        cerrarSesion,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};
