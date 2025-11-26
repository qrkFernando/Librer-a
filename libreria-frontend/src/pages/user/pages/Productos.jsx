import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import ApiClient from "../../../services/ApiClient";
import { ShoppingCart, BookOpen, AlertCircle, Eye } from "lucide-react";
import { useCarrito } from "../../../context/CarritoContext"; // ✅ Importar contexto

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const { agregarAlCarrito } = useCarrito(); // ✅ Obtener función del contexto

  // 🔹 Leer parámetro ?categoria=slug
  const params = new URLSearchParams(location.search);
  const categoriaSlug = params.get("categoria");

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        let endpoint = "/admin/productos";
        if (categoriaSlug) endpoint += `?categoria=${categoriaSlug}`;
        const { data } = await ApiClient.get(endpoint);
        setProductos(data);
      } catch (error) {
        console.error("❌ Error al cargar productos:", error);
      } finally {
        setLoading(false);
      }
    };

    cargarProductos();
  }, [categoriaSlug]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-blue-600 text-xl font-semibold">
        Cargando productos...
      </div>
    );

  if (productos.length === 0)
    return (
      <div className="flex flex-col justify-center items-center h-screen text-gray-500">
        <BookOpen size={48} />
        <p className="mt-2 text-lg">
          No hay productos disponibles en esta categoría.
        </p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-10">
        {categoriaSlug ? `Libros de ${categoriaSlug}` : "Todos los libros 📚"}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {productos.map((p) => {
          const stockDisponible = p.stock ?? 0;

          return (
            <div
              key={p.id}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition-transform transform hover:-translate-y-1 border border-gray-100 flex flex-col"
            >
              <Link to={`/producto/${p.id}`} className="block">
                <img
                  src={
                    p.imagen?.startsWith("http")
                      ? p.imagen
                      : `http://localhost:8080/${p.imagen?.replace(/^\/+/, "")}`
                  }
                  alt={p.titulo}
                  className="w-full h-56 object-cover rounded-t-2xl hover:scale-105 transition-transform duration-300"
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/200x250?text=Sin+Imagen")
                  }
                />
              </Link>

              <div className="p-5 flex flex-col flex-grow">
                <div className="flex-grow">
                  <Link to={`/producto/${p.id}`}>
                    <h2 className="text-lg font-semibold text-blue-800 truncate mb-1 hover:text-blue-600 transition">
                      {p.titulo}
                    </h2>
                  </Link>
                  <p className="text-sm text-gray-500 mb-2 italic">{p.autor}</p>

                  <p className="text-xl font-bold text-blue-700 mb-2">
                    {p.precio} {p.moneda}
                  </p>

                  {stockDisponible > 0 ? (
                    <p className="text-sm text-green-600 font-medium mb-3">
                      En stock:{" "}
                      <span className="font-semibold">
                        {stockDisponible} unidades
                      </span>
                    </p>
                  ) : (
                    <p className="text-sm text-red-500 flex items-center gap-1 mb-3">
                      <AlertCircle size={16} /> Sin stock
                    </p>
                  )}
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/producto/${p.id}`}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2 transition"
                  >
                    <Eye size={18} /> Ver detalles
                  </Link>
                  
                  {stockDisponible > 0 ? (
                    <button
                      className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-semibold py-2 rounded-lg flex items-center justify-center gap-2 transition"
                      onClick={() => agregarAlCarrito(p, 1)} // ✅ Aquí la magia
                    >
                      <ShoppingCart size={18} /> Agregar
                    </button>
                  ) : (
                    <button
                      disabled
                      className="flex-1 bg-gray-200 text-gray-500 font-semibold py-2 rounded-lg flex items-center justify-center gap-2 cursor-not-allowed"
                    >
                      <AlertCircle size={18} /> Sin stock
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
