import { useState, useEffect } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import ApiClient from "../../services/ApiClient";
import { User, Mail, Phone, Shield, Calendar, Eye, Ban } from "lucide-react";

export default function UserManager() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      setLoading(true);
      const { data } = await ApiClient.get("/admin/usuarios");
      setUsuarios(data);
    } catch (err) {
      console.error("Error al cargar usuarios:", err);
      setError("Error al cargar la lista de usuarios");
    } finally {
      setLoading(false);
    }
  };

  const toggleUsuario = async (usuarioId, habilitado) => {
    try {
      await ApiClient.put(`/admin/usuarios/${usuarioId}/toggle`, {
        habilitado: !habilitado
      });
      setMensaje(habilitado ? "Usuario deshabilitado" : "Usuario habilitado");
      cargarUsuarios();
    } catch (err) {
      console.error("Error al cambiar estado del usuario:", err);
      setError("Error al cambiar el estado del usuario");
    }
  };

  if (loading) {
    return (
      <AdminLayout username="admin">
        <div className="flex justify-center items-center h-64">
          <div className="text-xl text-gray-600">Cargando usuarios...</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout username="admin">
      <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <User className="text-blue-700" size={28} />
          <h1 className="text-2xl font-bold text-blue-700">
            Gestión de Usuarios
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {usuarios.map((usuario) => (
            <div
              key={usuario.id}
              className={`border rounded-xl p-6 transition-all duration-200 ${
                usuario.habilitado
                  ? "border-green-200 bg-green-50"
                  : "border-red-200 bg-red-50"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-full ${
                      usuario.habilitado ? "bg-green-200" : "bg-red-200"
                    }`}
                  >
                    <User
                      size={20}
                      className={
                        usuario.habilitado ? "text-green-700" : "text-red-700"
                      }
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {usuario.nombreUsuario}
                    </h3>
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                        usuario.habilitado
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {usuario.habilitado ? "Activo" : "Inactivo"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail size={16} />
                  <span className="truncate">{usuario.correo}</span>
                </div>
                
                {usuario.telefono && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone size={16} />
                    <span>{usuario.telefono}</span>
                  </div>
                )}
                
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar size={16} />
                  <span>
                    Registro: {new Date(usuario.creadoEn).toLocaleDateString()}
                  </span>
                </div>

                {usuario.roles && usuario.roles.length > 0 && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Shield size={16} />
                    <div className="flex gap-1">
                      {usuario.roles.map((rol, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs"
                        >
                          {rol.nombre}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => alert(`Ver detalles de ${usuario.nombreUsuario}`)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-sm flex items-center justify-center gap-1"
                >
                  <Eye size={16} />
                  Ver
                </button>
                
                <button
                  onClick={() => toggleUsuario(usuario.id, usuario.habilitado)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm flex items-center justify-center gap-1 ${
                    usuario.habilitado
                      ? "bg-red-600 hover:bg-red-700 text-white"
                      : "bg-green-600 hover:bg-green-700 text-white"
                  }`}
                >
                  <Ban size={16} />
                  {usuario.habilitado ? "Deshabilitar" : "Habilitar"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {usuarios.length === 0 && !loading && (
          <div className="text-center py-12">
            <User size={48} className="text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No hay usuarios registrados</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}