import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth";
import { 
  Home, 
  Users, 
  BookOpen, 
  ShoppingBag, 
  Shield, 
  LogOut, 
  Folder,
  Truck 
} from "lucide-react"; // ← Importamos ícono para Couriers

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { name: "Dashboard", icon: <Home size={20} />, path: "/admin/dashboard" },
    { name: "Usuarios", icon: <Users size={20} />, path: "/admin/usuarios" },
    { name: "Libros", icon: <BookOpen size={20} />, path: "/admin/libros" },
    { name: "Categorías", icon: <Folder size={20} />, path: "/admin/categorias" },
    { name: "Pedidos", icon: <ShoppingBag size={20} />, path: "/admin/pedidos" },

    // 🔹 Nueva sección: Transportistas / Couriers
    { name: "Transportistas", icon: <Truck size={20} />, path: "/admin/couriers" },

    // 🔹 Auditoría OTP
    { name: "Auditoría OTP", icon: <Shield size={20} />, path: "/admin/otp-logs" },
  ];

  return (
    <aside className="h-screen w-64 bg-blue-900 text-white flex flex-col justify-between shadow-lg">
      <div>
        <div className="p-6 text-center border-b border-blue-700">
          <h1 className="text-2xl font-bold tracking-wide">📚 Librería Admin</h1>
        </div>

        <nav className="mt-6 flex flex-col space-y-1">
          {menu.map((item) => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 py-2 px-6 text-left transition-all duration-200 ${
                  active
                    ? "bg-blue-800 border-l-4 border-white"
                    : "hover:bg-blue-800"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <button
        onClick={() => {
          logout();
          navigate("/login");
        }}
        className="flex items-center justify-center gap-2 py-3 bg-blue-800 hover:bg-red-600 transition-all"
      >
        <LogOut size={18} />
        Cerrar sesión
      </button>
    </aside>
  );
}
