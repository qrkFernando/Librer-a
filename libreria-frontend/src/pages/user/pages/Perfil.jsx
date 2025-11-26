import { useState, useEffect } from "react";
import { useAuth } from "../../../hooks/useAuth";
import { Link } from "react-router-dom";
import { User, Mail, Shield, Package, Eye, Calendar } from "lucide-react";

export default function Perfil() {
  const { user, logout } = useAuth();
  const [pedidosRecientes, setPedidosRecientes] = useState([]);
  const [loadingPedidos, setLoadingPedidos] = useState(true);

  // Cargar pedidos recientes del usuario
  useEffect(() => {
    const cargarPedidosRecientes = async () => {
      if (!user?.id) return;
      
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`http://localhost:8080/api/pedidos/usuario/${user.id}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          // Mostrar solo los 3 más recientes
          setPedidosRecientes(Array.isArray(data) ? data.slice(0, 3) : []);
        } else {
          console.log("No se pudieron cargar los pedidos");
          setPedidosRecientes([]);
        }
      } catch (error) {
        console.error("Error al cargar pedidos:", error);
        setPedidosRecientes([]);
      } finally {
        setLoadingPedidos(false);
      }
    };

    cargarPedidosRecientes();
  }, [user]);

  // 🔹 Si NO hay usuario → mostrar pantalla de login
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-700">
        <h2 className="text-xl font-semibold mb-3">Debes iniciar sesión</h2>

        <Link
          to="/login"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
        >
          Ir al Login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-6">
      <h1 className="text-3xl font-bold text-blue-700 text-center mb-8">
        Mi Perfil
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Información del Usuario */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <User className="text-blue-700" size={24} />
            <h2 className="text-xl font-semibold text-gray-800">Información Personal</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <User size={20} className="text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Nombre de usuario</p>
                <p className="font-semibold text-gray-900">{user.nombreUsuario}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={20} className="text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Correo electrónico</p>
                <p className="font-semibold text-gray-900">{user.correo}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Shield size={20} className="text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Roles</p>
                <div className="flex gap-1 mt-1">
                  {user.roles?.map((rol, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm"
                    >
                      {rol}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={logout}
            className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition"
          >
            Cerrar Sesión
          </button>
        </div>

        {/* Historial de Pedidos Recientes */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Package className="text-blue-700" size={24} />
              <h2 className="text-xl font-semibold text-gray-800">Pedidos Recientes</h2>
            </div>
            <Link
              to="/historial"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1"
            >
              <Eye size={16} />
              Ver todo
            </Link>
          </div>

          {loadingPedidos ? (
            <div className="text-center py-8 text-gray-500">
              Cargando pedidos...
            </div>
          ) : pedidosRecientes.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Package size={48} className="mx-auto mb-3 text-gray-400" />
              <p>No tienes pedidos aún</p>
              <Link
                to="/productos"
                className="inline-block mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition"
              >
                Empezar a comprar
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {pedidosRecientes.map((pedido) => (
                <div
                  key={pedido.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900">
                      Pedido #{pedido.numeroPedido}
                    </h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        pedido.estado === 'PAGADO'
                          ? 'bg-green-100 text-green-800'
                          : pedido.estado === 'PENDIENTE'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {pedido.estado}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(pedido.creadoEn).toLocaleDateString()}
                    </span>
                    <span className="font-semibold text-blue-700">
                      {pedido.montoTotal} {pedido.moneda}
                    </span>
                  </div>

                  {pedido.items && pedido.items.length > 0 && (
                    <div className="mt-2 text-sm text-gray-600">
                      <p>{pedido.items.length} producto{pedido.items.length > 1 ? 's' : ''}</p>
                    </div>
                  )}
                </div>
              ))}
              
              <Link
                to="/historial"
                className="block text-center bg-blue-50 hover:bg-blue-100 text-blue-700 py-3 rounded-lg font-medium transition"
              >
                Ver historial completo
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
