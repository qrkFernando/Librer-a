// HistorialPedidos.jsx
import { useEffect, useState } from "react";
import AuthService from "../../../services/AuthService";

export default function HistorialPedidos() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    const cargar = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.error("❌ No hay token");
          alert("No estás logueado. Redirigiendo al login...");
          window.location.href = "/login";
          return;
        }

        // Obtener usuario real del token
        const { data: usuario } = await AuthService.me();
        console.log("🎯 Usuario real:", usuario);
        
        const resPedidos = await fetch(
          `http://localhost:8080/api/pedidos/usuario/${usuario.id}`,
          {
            headers: {
              "Authorization": `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        // Si la API responde 400/401/403 NO intentes parsear JSON
        if (!resPedidos.ok) {
          console.error("❌ Error HTTP:", resPedidos.status);
          
          // Solo redirigir al login en caso de autenticación fallida
          if (resPedidos.status === 401) {
            console.error("Token expirado, redirigiendo al login...");
            localStorage.removeItem("token");
            localStorage.removeItem("refreshToken");
            window.location.href = "/login";
            return;
          }
          
          // Para otros errores, solo log y continuar
          if (resPedidos.status === 500 || resPedidos.status === 400) {
            console.log("Error del servidor, mostrando lista vacía");
            setPedidos([]);
            return;
          }
          
          // Para otros casos, intentar continuar
          setPedidos([]);
          return;
        }

        let lista;
        try {
          lista = await resPedidos.json();
        } catch (err) {
          console.error("❌ No se pudo parsear JSON:", err);
          setPedidos([]);
          return;
        }

        console.log("PEDIDOS DTO =>", lista);

        console.log("✅ Pedidos reales cargados:", lista);
        
        // Si la respuesta tiene estructura con mensaje y pedidos, extraer pedidos
        if (lista && lista.pedidos && Array.isArray(lista.pedidos)) {
          lista = lista.pedidos;
        }
        
        if (!Array.isArray(lista)) {
          console.error("❌ La respuesta no es lista:", lista);
          setPedidos([]);
          return;
        }

        // Pedidos reales con productos incluidos
        setPedidos(lista);
      } catch (error) {
        console.error("❌ Error cargando historial:", error);
      }
    };

    cargar();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-10">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Mis Pedidos
      </h1>

      {pedidos.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
          <div className="text-6xl mb-4">📋</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No hay pedidos disponibles</h3>
          <p className="text-gray-500">Tus compras aparecerán aquí una vez que las realices.</p>
        </div>
      ) : (
        pedidos.map((p) => (
        <div key={p.id} className="bg-white p-6 rounded-lg shadow-lg mb-6 border">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-semibold text-blue-700">Pedido {p.numeroPedido}</h3>
              <p className="text-sm text-gray-500">Creado: {new Date(p.creadoEn).toLocaleDateString()}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              p.estado === 'PAGADO' ? 'bg-green-100 text-green-800' :
              p.estado === 'PENDIENTE' ? 'bg-yellow-100 text-yellow-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {p.estado}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-lg font-medium">
                Total: <span className="text-blue-700">{p.montoTotal} {p.moneda}</span>
              </p>
              <p className="text-sm text-gray-600">Método de envío: {p.metodoEnvio}</p>
            </div>

            {/* INFORMACIÓN DE PAGO */}
            {p.pagos && p.pagos.length > 0 && (
              <div className="bg-gray-50 p-3 rounded">
                <h4 className="font-medium text-gray-800 mb-2">Información de Pago</h4>
                {p.pagos.map((pago, index) => (
                  <div key={pago.id || index} className="text-sm">
                    <p><b>Método:</b> {pago.proveedor}</p>
                    <p><b>Estado:</b> {pago.estado}</p>
                    {pago.transaccionId && (
                      <p><b>ID Transacción:</b> {pago.transaccionId}</p>
                    )}
                    <p><b>Fecha:</b> {new Date(pago.fechaPago).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* PRODUCTOS DEL PEDIDO */}
          <div className="mb-4">
            <h4 className="font-medium text-gray-800 mb-2">Productos</h4>
            {p.items && p.items.length > 0 ? (
              <div className="space-y-2">
                {p.items.map((item, index) => (
                  <div key={item.productoId || index} className="flex justify-between text-sm bg-gray-50 p-2 rounded">
                    <span>{item.titulo} x{item.cantidad}</span>
                    <span>{item.subtotal} {item.moneda}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600">⚠️</span>
                  <div>
                    <p className="text-yellow-800 font-medium">Productos no disponibles en este pedido</p>
                    <p className="text-yellow-700 text-sm mt-1">
                      Este pedido fue procesado correctamente pero los detalles de productos no están disponibles. 
                      Para ver el resumen completo, descarga la boleta.
                    </p>
                    <div className="mt-2 p-2 bg-yellow-100 rounded text-sm">
                      <p><strong>Total pagado:</strong> {p.montoTotal} {p.moneda}</p>
                      <p><strong>Estado:</strong> {p.estado}</p>
                      <p><strong>Método de envío:</strong> {p.metodoEnvio}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* INFO DE ENVÍO */}
          {p.envio ? (
            <div className="mt-4 pt-4 border-t">
              <h4 className="font-medium text-gray-800 mb-2">Información de Envío</h4>
              <div className="text-sm space-y-1">
                <p><b>Estado:</b> {p.envio.estado}</p>
                <p><b>N° Seguimiento:</b> {p.envio.numeroSeguimiento}</p>
                <p><b>Transportista:</b> {p.envio.transportista?.nombre ?? "No asignado"}</p>
              </div>
            </div>
          ) : (
            <p className="mt-4 pt-4 border-t text-sm text-gray-500">
              Este pedido aún no tiene información de envío.
            </p>
          )}

          <button
            onClick={() =>
              window.open(
                `http://localhost:8080/api/boletas/${p.id}`,
                "_blank"
              )
            }
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition"
          >
            📄 Descargar Boleta
          </button>
        </div>
        ))
      )}
    </div>
  );
}
