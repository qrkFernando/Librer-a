import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useCarrito } from "../../../context/CarritoContext";
import { ArrowLeft, ShoppingCart, Star } from "lucide-react";

export default function ProductoDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { agregarAlCarrito } = useCarrito();
  
  const [producto, setProducto] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    cargarProducto();
  }, [id]);

  const cargarProducto = async () => {
    try {
      const res = await fetch(`http://localhost:8080/api/admin/productos/${id}`);
      if (!res.ok) throw new Error("Producto no encontrado");
      const data = await res.json();
      setProducto(data);
    } catch (err) {
      console.error(err);
      setError("No se pudo cargar el producto");
    } finally {
      setLoading(false);
    }
  };

  const handleAgregarCarrito = async () => {
    try {
      await agregarAlCarrito(producto, cantidad);
      alert("✅ Producto agregado al carrito");
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-xl text-gray-600">Cargando producto...</div>
    </div>
  );

  if (error || !producto) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-xl text-red-600 mb-4">{error || "Producto no encontrado"}</p>
        <Link to="/productos" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Volver a productos
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-6">
        {/* Botón volver */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
        >
          <ArrowLeft size={20} />
          Volver
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Imagen del producto */}
            <div className="flex justify-center">
              <img
                src={
                  producto.imagen
                    ? producto.imagen.startsWith("http")
                      ? producto.imagen
                      : `http://localhost:8080/${producto.imagen.replace(/^\/+/, "")}`
                    : "https://via.placeholder.com/400x500?text=Sin+Imagen"
                }
                alt={producto.titulo}
                className="w-full max-w-md h-96 object-cover rounded-lg shadow-lg"
              />
            </div>

            {/* Información del producto */}
            <div className="space-y-6">
              <div>
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                  {producto.categoria?.nombre || "Sin categoría"}
                </span>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{producto.titulo}</h1>
                <p className="text-xl text-gray-600 mb-4">por {producto.autor}</p>
                
                {/* Rating falso para decoración */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={20}
                        className={star <= 4 ? "text-yellow-400 fill-current" : "text-gray-300"}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600">(4.0) - 127 reseñas</span>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {producto.precio} {producto.moneda}
                </div>
                <p className="text-green-600 font-medium">
                  ✅ En stock ({producto.stock} disponibles)
                </p>
              </div>

              {producto.descripcion && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Descripción</h3>
                  <p className="text-gray-700 leading-relaxed">{producto.descripcion}</p>
                </div>
              )}

              {/* Información adicional */}
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>SKU:</strong> {producto.sku}</p>
                <p><strong>Disponibilidad:</strong> {producto.activo ? "Disponible" : "No disponible"}</p>
              </div>

              {/* Controles de compra */}
              {producto.activo && producto.stock > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <label className="font-medium">Cantidad:</label>
                    <select
                      value={cantidad}
                      onChange={(e) => setCantidad(parseInt(e.target.value))}
                      className="border border-gray-300 rounded-lg px-3 py-2"
                    >
                      {Array.from({ length: Math.min(producto.stock, 10) }, (_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={handleAgregarCarrito}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={20} />
                    Agregar al carrito
                  </button>

                  <Link
                    to="/carrito"
                    className="block w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition text-center"
                  >
                    Ir al carrito
                  </Link>
                </div>
              )}

              {(!producto.activo || producto.stock === 0) && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-700 font-medium">
                    {!producto.activo ? "Producto no disponible" : "Sin stock disponible"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}