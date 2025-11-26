import { useState, useEffect } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import ApiClient from "../../services/ApiClient";
import { Package, User, Calendar, DollarSign, Eye, Truck, ChevronDown, ChevronUp } from "lucide-react";

export default function OrderManager() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [expandido, setExpandido] = useState({});
  const [transportistas, setTransportistas] = useState([]);

  useEffect(() => {
    cargarPedidos();
    cargarTransportistas();
  }, []);

  const cargarPedidos = async () => {
    try {
      setLoading(true);
      
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No hay token de autenticación. Por favor inicia sesión.");
        return;
      }

      const { data } = await ApiClient.get("/pedidos");
      setPedidos(data);
      setError(""); // Limpiar errores previos
    } catch (err) {
      console.error("Error al cargar pedidos:", err);
      if (err.response?.status === 403) {
        setError("No tienes permisos para ver esta información. Se requiere rol de administrador.");
      } else if (err.response?.status === 401) {
        setError("Tu sesión ha expirado. Por favor inicia sesión nuevamente.");
        localStorage.removeItem("token");
        window.location.href = "/login";
      } else {
        setError(`Error al cargar pedidos: ${err.response?.data?.message || err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const actualizarEstadoPedido = async (pedidoId, nuevoEstado) => {
    try {
      await ApiClient.put(`/pedidos/${pedidoId}/estado?estado=${nuevoEstado}`);
      setMensaje(`Estado del pedido actualizado a: ${nuevoEstado}`);
      cargarPedidos();
    } catch (err) {
      console.error("Error al actualizar pedido:", err);
      setError("Error al actualizar el estado del pedido");
    }
  };

  const cargarTransportistas = async () => {
    try {
      const { data } = await ApiClient.get("/envios/transportistas");
      setTransportistas(data);
    } catch (err) {
      console.error("Error al cargar transportistas:", err);
    }
  };

  const asignarTransportista = async (pedidoId) => {
    if (transportistas.length === 0) {
      alert("No hay transportistas disponibles");
      return;
    }

    // Crear una lista de opciones para mostrar al usuario
    const opciones = transportistas.map((t, index) => `${index + 1}. ${t.nombre}`).join('\n');
    const seleccion = prompt(`Selecciona un transportista (1-${transportistas.length}):\n${opciones}`);
    
    if (!seleccion) return;
    
    const indice = parseInt(seleccion) - 1;
    if (indice < 0 || indice >= transportistas.length) {
      alert("Selección inválida");
      return;
    }

    const transportistaId = transportistas[indice].id;
    
    try {
      await ApiClient.put(`/envios/pedido/${pedidoId}/asignar-transportista?transportistaId=${transportistaId}`);
      setMensaje(`Transportista ${transportistas[indice].nombre} asignado correctamente`);
      cargarPedidos();
    } catch (err) {
      console.error("Error al asignar transportista:", err);
      setError("Error al asignar transportista");
    }
  };

  const toggleExpansion = (pedidoId) => {
    setExpandido(prev => ({
      ...prev,
      [pedidoId]: !prev[pedidoId]
    }));
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'PAGADO': return 'bg-green-100 text-green-800';
      case 'PENDIENTE': return 'bg-yellow-100 text-yellow-800';
      case 'ENVIADO': return 'bg-blue-100 text-blue-800';
      case 'ENTREGADO': return 'bg-purple-100 text-purple-800';
      case 'CANCELADO': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <AdminLayout username="admin">
        <div className="flex justify-center items-center h-64">
          <div className="text-xl text-gray-600">Cargando pedidos...</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout username="admin">
      <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Package className="text-blue-700" size={28} />
          <h1 className="text-2xl font-bold text-blue-700">
            Gestión de Pedidos
          </h1>
        </div>

        {mensaje && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <p className="text-green-800">✅ {mensaje}</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <p className="text-red-800">❌ {error}</p>
          </div>
        )}

        <div className="space-y-4">
          {pedidos.map((pedido) => (
            <div
              key={pedido.id}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <div className="bg-gray-50 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Package size={20} className="text-blue-700" />
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900">
                        Pedido #{pedido.numeroPedido}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Calendar size={16} />
                          {new Date(pedido.creadoEn).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <User size={16} />
                          ID Usuario: {pedido.usuarioId}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getEstadoColor(pedido.estado)}`}>
                      {pedido.estado}
                    </span>
                    
                    <div className="text-right">
                      <p className="font-semibold text-lg text-gray-900">
                        {pedido.montoTotal} {pedido.moneda}
                      </p>
                      <p className="text-sm text-gray-600">{pedido.metodoEnvio}</p>
                    </div>

                    <button
                      onClick={() => toggleExpansion(pedido.id)}
                      className="p-2 hover:bg-gray-200 rounded-lg transition"
                    >
                      {expandido[pedido.id] ? (
                        <ChevronUp size={20} />
                      ) : (
                        <ChevronDown size={20} />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {expandido[pedido.id] && (
                <div className="p-6 space-y-6">
                  {/* Productos del pedido */}
                  {pedido.items && pedido.items.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Productos</h4>
                      <div className="space-y-2">
                        {pedido.items.map((item, index) => (
                          <div
                            key={item.productoId || index}
                            className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"
                          >
                            <div>
                              <p className="font-medium">{item.titulo}</p>
                              <p className="text-sm text-gray-600">
                                Cantidad: {item.cantidad} × {item.precioUnitario} {item.moneda}
                              </p>
                            </div>
                            <p className="font-semibold">
                              {item.subtotal} {item.moneda}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Información de pago */}
                  {pedido.pagos && pedido.pagos.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Información de Pago</h4>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        {pedido.pagos.map((pago, index) => (
                          <div key={pago.id || index} className="flex justify-between items-center">
                            <div>
                              <p className="font-medium">{pago.proveedor}</p>
                              <p className="text-sm text-gray-600">
                                {pago.transaccionId && `ID: ${pago.transaccionId}`}
                              </p>
                              <p className="text-sm text-gray-600">
                                {new Date(pago.fechaPago).toLocaleString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">{pago.monto} {pago.moneda}</p>
                              <span className={`px-2 py-1 rounded text-xs font-medium ${getEstadoColor(pago.estado)}`}>
                                {pago.estado}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Acciones */}
                  <div className="flex gap-3 flex-wrap">
                    <select
                      value={pedido.estado}
                      onChange={(e) => actualizarEstadoPedido(pedido.id, e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2"
                    >
                      <option value="PENDIENTE">Pendiente</option>
                      <option value="PAGADO">Pagado</option>
                      <option value="ENVIADO">Enviado</option>
                      <option value="ENTREGADO">Entregado</option>
                      <option value="CANCELADO">Cancelado</option>
                    </select>

                    <button
                      onClick={() => window.open(`http://localhost:8080/api/boletas/${pedido.id}`, '_blank')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                    >
                      <Eye size={16} />
                      Ver Boleta
                    </button>

                    <button
                      onClick={() => asignarTransportista(pedido.id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                    >
                      <Truck size={16} />
                      Asignar Transportista
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {pedidos.length === 0 && !loading && (
          <div className="text-center py-12">
            <Package size={48} className="text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No hay pedidos registrados</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}