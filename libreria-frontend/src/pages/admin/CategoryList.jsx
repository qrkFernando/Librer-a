import { useEffect, useState } from "react";
import CategoryService from "../../services/CategoryService";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { PlusCircle, Edit, Trash2, Image as ImageIcon, Upload } from "lucide-react";

export default function CategoryList() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ nombre: "", slug: "" });
  const [imagen, setImagen] = useState(null);
  const [preview, setPreview] = useState(null);
  const [editId, setEditId] = useState(null);

  // 🔹 Cargar categorías
  const fetchCategorias = async () => {
    try {
      const { data } = await CategoryService.list();
      setCategorias(data);
    } catch (err) {
      console.error("Error al obtener categorías:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategorias();
  }, []);

  // 🔹 Manejo de cambios
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImagen(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  // 🔹 Crear o actualizar
  const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("📤 Enviando categoría:", {
    nombre: form.nombre,
    slug: form.slug,
    imagen: imagen ? imagen.name : "Sin imagen",
  });

  try {
    const formData = new FormData();
    formData.append("nombre", form.nombre);
    formData.append("slug", form.slug);
    if (imagen) formData.append("imagen", imagen);

    if (editId) {
      await CategoryService.update(editId, formData);
    } else {
      await CategoryService.create(formData);
    }

    // Reset
    setForm({ nombre: "", slug: "" });
    setImagen(null);
    setPreview(null);
    setEditId(null);
    fetchCategorias();
  } catch (err) {
    console.error("Error al guardar categoría:", err);
    alert("❌ Error al guardar la categoría");
  }
};

  // 🔹 Editar
  const handleEdit = (cat) => {
    setForm({ nombre: cat.nombre, slug: cat.slug });
    setPreview(cat.imagen || null);
    setEditId(cat.id);
  };

  // 🔹 Eliminar
  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar esta categoría?")) return;
    await CategoryService.delete(id);
    fetchCategorias();
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-6">
        <Header username="Administrador" />

        <section className="mt-6 bg-white shadow-xl rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-blue-700 mb-6">
            Gestión de Categorías 📂
          </h2>

          {/* Formulario */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-wrap gap-3 mb-6 items-center"
            encType="multipart/form-data"
          >
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              value={form.nombre}
              onChange={handleChange}
              className="border p-2 rounded-lg flex-1 min-w-[200px]"
              required
            />
            <input
              type="text"
              name="slug"
              placeholder="Slug (ej: fantasia)"
              value={form.slug}
              onChange={handleChange}
              className="border p-2 rounded-lg flex-1 min-w-[200px]"
              required
            />

            {/* Subir imagen */}
            <label className="cursor-pointer flex items-center gap-2 bg-blue-100 px-3 py-2 rounded-lg hover:bg-blue-200">
              <Upload size={18} className="text-blue-700" />
              <span className="text-sm text-blue-700">
                {imagen ? imagen.name : "Seleccionar imagen"}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {preview && (
              <img
                src={preview}
                alt="Vista previa"
                className="w-14 h-14 object-cover rounded-lg border"
              />
            )}

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-1"
            >
              <PlusCircle size={18} /> {editId ? "Actualizar" : "Agregar"}
            </button>
          </form>

          {/* Tabla */}
          {loading ? (
            <p className="text-gray-500 text-center">Cargando categorías...</p>
          ) : categorias.length === 0 ? (
            <p className="text-gray-500 text-center">No hay categorías.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-blue-100 text-blue-700">
                  <tr>
                    <th className="p-3 text-left">Imagen</th>
                    <th className="p-3 text-left">Nombre</th>
                    <th className="p-3 text-left">Slug</th>
                    <th className="p-3 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {categorias.map((cat) => (
                    <tr
                      key={cat.id}
                      className="border-b hover:bg-blue-50 transition-all"
                    >
                      <td className="p-3">
                        {cat.imagen ? (
                          <img
                            src={cat.imagen}
                            alt={cat.nombre}
                            className="w-12 h-12 object-cover rounded-lg border"
                          />
                        ) : (
                          <div className="w-12 h-12 flex items-center justify-center bg-gray-200 rounded-lg">
                            <ImageIcon className="text-gray-500" size={18} />
                          </div>
                        )}
                      </td>
                      <td className="p-3">{cat.nombre}</td>
                      <td className="p-3">{cat.slug}</td>
                      <td className="p-3 text-center flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(cat)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(cat.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
