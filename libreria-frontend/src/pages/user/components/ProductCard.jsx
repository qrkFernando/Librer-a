import { ShoppingCart, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useCarrito } from "../../../context/CarritoContext"; // 🔹 Ajusta la ruta si es necesario

export default function ProductCard({ producto }) {
  const { agregarAlCarrito } = useCarrito(); // 🔹 Usa el contexto del carrito
  const stockDisponible = producto.stock ?? 0;

  const handleAdd = () => {
    if (stockDisponible <= 0) return;
    agregarAlCarrito({
      id: producto.id,
      titulo: producto.titulo,
      precio: Number(producto.precio),
      moneda: producto.moneda,
      imagen: producto.imagen?.startsWith("http")
        ? producto.imagen
        : `http://localhost:8080${producto.imagen}`,
      stock: stockDisponible,
      autor: producto.autor,
    });
  };

  return (
    <div className="bg-white shadow-md hover:shadow-xl rounded-2xl overflow-hidden transition-transform transform hover:-translate-y-1 border border-gray-100 flex flex-col">
      {/* 🖼 Imagen del producto */}
      <Link to={`/producto/${producto.id}`} className="relative group">
        <img
          src={
            producto.imagen?.startsWith("http")
              ? producto.imagen
              : `http://localhost:8080${producto.imagen}`
          }
          alt={producto.titulo}
          className="w-full h-64 object-cover rounded-t-2xl transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      {/* 📖 Detalles */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-lg font-semibold text-blue-800 truncate mb-1">
            {producto.titulo}
          </h3>
          <p className="text-sm text-gray-500 italic mb-2">{producto.autor}</p>

          <p className="text-xl font-bold text-blue-700 mb-1">
            {producto.precio} {producto.moneda}
          </p>

          {/* Mostrar stock */}
          {stockDisponible > 0 ? (
            <p className="text-sm text-green-600 font-medium">
              En stock:{" "}
              <span className="font-semibold">{stockDisponible}</span>
            </p>
          ) : (
            <p className="text-sm text-red-500 flex items-center gap-1">
              <AlertCircle size={15} /> Sin stock
            </p>
          )}
        </div>

        {/* 🛒 Botón Agregar al carrito */}
        <button
          disabled={stockDisponible <= 0}
          onClick={handleAdd}
          className={`mt-4 py-2 rounded-lg flex items-center justify-center gap-2 font-semibold transition
            ${
              stockDisponible > 0
                ? "bg-yellow-400 hover:bg-yellow-500 text-blue-900"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }`}
        >
          {stockDisponible > 0 ? (
            <>
              <ShoppingCart size={18} /> Agregar al carrito
            </>
          ) : (
            <>
              <AlertCircle size={18} /> No disponible
            </>
          )}
        </button>
      </div>
    </div>
  );
}