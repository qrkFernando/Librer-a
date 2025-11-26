import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthService from "../../services/AuthService";
import { useAuth } from "../../hooks/useAuth";
import AdminLayout from "../../layouts/AdminLayout";
import StatsCard from "./components/StatsCard";
import { Users, BookOpen, ShoppingBag, DollarSign } from "lucide-react";

export default function AdminDashboard() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await AuthService.me();
        setUserData(data);
      } catch (err) {
        console.error("Error al obtener datos:", err);
        logout();
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center text-gray-500 text-xl">
        Cargando panel...
      </div>
    );

  return (
    <AdminLayout username={userData?.nombreUsuario || "Admin"}>
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Usuarios" value="120" icon={<Users size={28} />} />
        <StatsCard title="Libros" value="320" icon={<BookOpen size={28} />} />
        <StatsCard title="Pedidos" value="45" icon={<ShoppingBag size={28} />} />
        <StatsCard title="Ingresos" value="$12,430" icon={<DollarSign size={28} />} />
      </section>

      <section className="mt-10">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Actividad reciente</h3>
        <div className="bg-white rounded-lg shadow p-4">
          <ul className="text-gray-600 space-y-2">
            <li>📦 Pedido #1345 completado.</li>
            <li>
              👤 Nuevo usuario registrado: <strong>luis24</strong>.
            </li>
            <li>📕 Libro “El Principito” actualizado en inventario.</li>
          </ul>
        </div>
      </section>
    </AdminLayout>
  );
}
