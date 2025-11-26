import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, BookOpen, User, Grid, LogIn } from "lucide-react";
import { useCarrito } from "../../../context/CarritoContext";
import { useAuth } from "../../../hooks/useAuth";

export default function HeaderClient() {
  const { carrito } = useCarrito();
  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  const { user } = useAuth();

  return (
    <header className="bg-blue-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        
        {/* Logo */}
        <Link
          to="/user/profile"
          className="flex items-center gap-2 text-2xl font-bold"
        >
          <BookOpen size={28} />
          <span className="text-yellow-300">Librería Online</span>
        </Link>

        {/* Navegación */}
        <nav className="flex items-center gap-6 text-sm md:text-base">
          
          <NavLink
            to="/user/profile"
            className={({ isActive }) =>
              `hover:text-yellow-300 transition ${
                isActive ? "text-yellow-300 font-semibold" : ""
              }`
            }
          >
            Inicio
          </NavLink>

          <NavLink
            to="/categorias"
            className={({ isActive }) =>
              `hover:text-yellow-300 transition flex items-center gap-1 ${
                isActive ? "text-yellow-300 font-semibold" : ""
              }`
            }
          >
            <Grid size={18} /> Categorías
          </NavLink>

          <NavLink
            to="/productos"
            className={({ isActive }) =>
              `hover:text-yellow-300 transition ${
                isActive ? "text-yellow-300 font-semibold" : ""
              }`
            }
          >
            Productos
          </NavLink>

          {/* Carrito */}
          <NavLink
            to="/carrito"
            className={({ isActive }) =>
              `hover:text-yellow-300 transition relative flex items-center gap-1 ${
                isActive ? "text-yellow-300 font-semibold" : ""
              }`
            }
          >
            <ShoppingCart size={18} /> Carrito
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-yellow-400 text-blue-900 text-xs font-bold px-2 rounded-full">
                {totalItems}
              </span>
            )}
          </NavLink>

          {/* Si NO está logueado → mostrar botón Login */}
          {!user && (
            <NavLink
              to="/login"
              className="flex items-center gap-1 bg-yellow-400 text-blue-900 px-3 py-1 rounded-lg hover:bg-yellow-300 transition"
            >
              <LogIn size={16} /> Iniciar Sesión
            </NavLink>
          )}

          {/* Si está logueado → mostrar nombre */}
          {user && (
            <NavLink
              to="/perfil"
              className={({ isActive }) =>
                `hover:text-yellow-300 transition flex items-center gap-1 ${
                  isActive ? "text-yellow-300 font-semibold" : ""
                }`
              }
            >
              <User size={18} /> {user.nombreUsuario}
            </NavLink>
          )}

        </nav>
      </div>
    </header>
  );
}
