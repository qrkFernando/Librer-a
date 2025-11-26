import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ApiClient from "../../../services/ApiClient";
import ProductCard from "../components/ProductCard";
import portada from "../../../assets/portada.png";

export default function Home() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDestacados();
  }, []);

  const cargarDestacados = async () => {
    try {
      const { data } = await ApiClient.get("/admin/productos");
      // Puedes filtrar los 6 primeros como destacados
      setProductos(data.slice(0, 6));
    } catch (err) {
      console.error("Error al cargar productos destacados:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 🏷️ Hero Section */}
      <section
  className="relative bg-cover bg-center text-white py-20 text-center shadow-md"
  style={{
    backgroundImage: `url(${portada})`,
  }}
>
  <div className="absolute inset-0 bg-black bg-opacity-50"></div>
  <div className="relative z-10 max-w-4xl mx-auto px-6">
    <h1 className="text-4xl font-bold mb-40 drop-shadow-lg">
      Bienvenido a <span className="text-yellow-300">Librería Online</span>
    </h1>
    <p className="text-lg mb-6 drop-shadow-md">
      Descubre miles de libros de todos los géneros, desde clásicos hasta novedades.
    </p>
    <Link
      to="/productos"
      className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold px-6 py-3 rounded-lg transition-all shadow-md"
    >
      Explorar Catálogo
    </Link>
  </div>
</section>

      {/* 🧠 Sección de productos destacados */}
      <section className="max-w-6xl mx-auto py-16 px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          📚 Libros Destacados
        </h2>

        {loading ? (
          <p className="text-center text-gray-500">Cargando productos...</p>
        ) : productos.length === 0 ? (
          <p className="text-center text-gray-500">
            No hay libros destacados disponibles.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {productos.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        )}
      </section>

      {/* 🏁 Sección final */}
      <section className="bg-blue-50 py-12 text-center border-t border-gray-200">
        <h3 className="text-xl font-semibold text-gray-700 mb-3">
          ¿No sabes por dónde empezar?
        </h3>
        <p className="text-gray-600 mb-5">
          Explora nuestras categorías o busca tu autor favorito.
        </p>
        <Link
          to="/productos"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
        >
          Ver todos los libros
        </Link>
      </section>
    </div>
  );
}
