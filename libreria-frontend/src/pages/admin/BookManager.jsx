import { useState, useEffect } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import ApiClient from "../../services/ApiClient";
import CategoryService from "../../services/CategoryService";
import { Edit, Trash2, Save, X } from "lucide-react";

export default function BookManager() {
  const [books, setBooks] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState({
    id: null,
    titulo: "",
    autor: "",
    descripcion: "",
    precio: "",
    moneda: "USD",
    stock: "",
    categoriaId: "",
  });
  const [imagen, setImagen] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // 🟢 Cargar libros y categorías
  useEffect(() => {
    cargarLibros();
    cargarCategorias();
  }, []);

  const cargarLibros = async () => {
    try {
      const { data } = await ApiClient.get("/admin/productos");
      setBooks(data);
    } catch (err) {
      console.error(err);
      setError("Error al cargar libros");
    } finally {
      setLoading(false);
    }
  };

  const cargarCategorias = async () => {
    try {
      const { data } = await CategoryService.list();
      setCategorias(data);
    } catch (err) {
      console.error("Error al cargar categorías:", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");
    setError("");

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (imagen) formData.append("imagen", imagen);

    try {
      if (form.id) {
        // Actualizar libro
        await ApiClient.put(`/admin/productos/${form.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMensaje("✅ Libro actualizado correctamente");
      } else {
        // Crear nuevo libro
        await ApiClient.post("/admin/productos/crear", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMensaje("✅ Libro creado correctamente");
      }

      setForm({
        id: null,
        titulo: "",
        autor: "",
        descripcion: "",
        precio: "",
        moneda: "USD",
        stock: "",
        categoriaId: "",
      });
      setImagen(null);
      cargarLibros();
    } catch (err) {
      console.error(err);
      setError("❌ Error al guardar libro");
    }
  };

  const handleEdit = (book) => {
    setForm({
      id: book.id,
      titulo: book.titulo,
      autor: book.autor,
      descripcion: book.descripcion,
      precio: book.precio,
      moneda: book.moneda,
      stock: book.stock,
      categoriaId: book.categoria?.id || "",
    });
    setImagen(null);
    setMensaje("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este libro?")) return;
    try {
      await ApiClient.delete(`/admin/productos/${id}`);
      setBooks(books.filter((b) => b.id !== id));
    } catch (err) {
      console.error(err);
      alert("❌ Error al eliminar libro");
    }
  };

  return (
    <AdminLayout username="admin">
      <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">
          Gestión de Libros 📚
        </h1>

        {/* Mensajes */}
        {mensaje && <p className="text-green-600 mb-2">{mensaje}</p>}
        {error && <p className="text-red-500 mb-2">{error}</p>}

        {/* 🧾 Formulario de libro */}
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mb-8">
          <input
            name="titulo"
            value={form.titulo}
            onChange={handleChange}
            placeholder="Título"
            className="border rounded-lg p-2 col-span-1"
            required
          />
          <input
            name="autor"
            value={form.autor}
            onChange={handleChange}
            placeholder="Autor"
            className="border rounded-lg p-2 col-span-1"
            required
          />
          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            placeholder="Descripción"
            className="border rounded-lg p-2 col-span-2"
            rows="3"
          />
          <input
            type="number"
            name="precio"
            value={form.precio}
            onChange={handleChange}
            placeholder="Precio"
            className="border rounded-lg p-2 col-span-1"
            required
          />
          <input
            name="moneda"
            value={form.moneda}
            onChange={handleChange}
            placeholder="Moneda (USD)"
            className="border rounded-lg p-2 col-span-1"
          />
          <input
            type="number"
            name="stock"
            value={form.stock}
            onChange={handleChange}
            placeholder="Stock disponible"
            className="border rounded-lg p-2 col-span-1"
            required
          />

          {/* 🔽 Seleccionar categoría */}
          <select
            name="categoriaId"
            value={form.categoriaId}
            onChange={handleChange}
            className="border rounded-lg p-2 col-span-1"
            required
          >
            <option value="">Seleccionar categoría</option>
            {categorias.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nombre}
              </option>
            ))}
          </select>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImagen(e.target.files[0])}
            className="border rounded-lg p-2 col-span-2"
          />

          <div className="flex gap-3 col-span-2 justify-end">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Save size={18} />
              {form.id ? "Actualizar" : "Guardar"}
            </button>
            {form.id && (
              <button
                type="button"
                onClick={() =>
                  setForm({
                    id: null,
                    titulo: "",
                    autor: "",
                    descripcion: "",
                    precio: "",
                    moneda: "USD",
                    stock: "",
                    categoriaId: "",
                  })
                }
                className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 flex items-center gap-2"
              >
                <X size={18} /> Cancelar
              </button>
            )}
          </div>
        </form>

        {/* 📋 Tabla de libros */}
        {loading ? (
          <p className="text-center text-gray-500">Cargando libros...</p>
        ) : books.length === 0 ? (
          <p className="text-center text-gray-600">No hay libros registrados.</p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-blue-100 text-blue-700">
                <th className="p-3 text-left">Imagen</th>
                <th className="p-3 text-left">Título</th>
                <th className="p-3 text-left">Autor</th>
                <th className="p-3 text-left">Precio</th>
                <th className="p-3 text-left">Stock</th>
                <th className="p-3 text-left">Categoría</th>
                <th className="p-3 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr
                  key={book.id}
                  className="border-b hover:bg-blue-50 transition-all duration-200"
                >
                  <td className="p-3">
                    <img
                      src={
                        book.imagen
                          ? book.imagen.startsWith("http")
                            ? book.imagen
                            : `http://localhost:8080${book.imagen}`
                          : "/no-image.png"
                      }
                      alt={book.titulo}
                      className="w-12 h-12 object-cover rounded"
                    />
                  </td>
                  <td className="p-3 font-medium text-gray-800">{book.titulo}</td>
                  <td className="p-3">{book.autor}</td>
                  <td className="p-3">
                    {book.precio} {book.moneda}
                  </td>
                  <td className="p-3 text-center">{book.stock}</td>
                  <td className="p-3">{book.categoria?.nombre || "Sin categoría"}</td>
                  <td className="p-3 text-center flex justify-center gap-3">
                    <button
                      onClick={() => handleEdit(book)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(book.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
}