import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CategoryService from "../../../services/CategoryService";
import { BookOpen } from "lucide-react";

export default function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarCategorias = async () => {
      try {
        const { data } = await CategoryService.list();
        setCategorias(data);
      } catch (error) {
        console.error("❌ Error al cargar categorías:", error);
      } finally {
        setLoading(false);
      }
    };

    cargarCategorias();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-blue-600 text-xl">
        Cargando categorías...
      </div>
    );

  if (categorias.length === 0)
    return (
      <div className="flex flex-col justify-center items-center h-screen text-gray-500">
        <BookOpen size={48} />
        <p className="mt-2 text-lg">No hay categorías disponibles.</p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-10">
        Explora nuestras categorías 📚
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {categorias.map((cat) => (
          <Link
            key={cat.id}
            to={`/productos?categoria=${cat.slug}`}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1"
          >
            <img
              src={cat.imagen || "/no-image.png"}
              alt={cat.nombre}
              className="w-full h-48 object-cover rounded-t-2xl"
            />
            <div className="p-4 text-center">
              <h2 className="text-lg font-semibold text-blue-700 mb-2">
                {cat.nombre}
              </h2>
              <p className="text-gray-600 text-sm">
                Explora los mejores libros de esta categoría
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}