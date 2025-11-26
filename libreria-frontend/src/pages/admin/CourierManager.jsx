import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout"; // ← IMPORTANTE
import {
  listarCouriers,
  crearCourier,
  actualizarCourier,
  eliminarCourier,
} from "../../services/courierService";

export default function CourierManager() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nombre: "",
    codigoServicio: "",
    activo: true,
  });

  const [modoEdicion, setModoEdicion] = useState(false);

  useEffect(() => {
    cargarLista();
  }, []);

  const cargarLista = async () => {
    const data = await listarCouriers();
    setLista(Array.isArray(data) ? data : []);
  };

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (modoEdicion) {
      await actualizarCourier(form.id, form);
    } else {
      await crearCourier(form);
    }

    resetForm();
    cargarLista();
  };

  const resetForm = () => {
    setForm({ id: null, nombre: "", codigoServicio: "", activo: true });
    setModoEdicion(false);
  };

  const handleEditar = (courier) => {
    setForm(courier);
    setModoEdicion(true);
  };

  const handleEliminar = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar este courier?")) return;
    await eliminarCourier(id);
    cargarLista();
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6 text-blue-700">
          Gestión de Couriers / Transportistas
        </h1>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-md mb-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-semibold">Nombre</label>
              <input
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
                className="w-full border px-3 py-2 rounded-lg"
              />
            </div>

            <div>
              <label className="font-semibold">Código de Servicio</label>
              <input
                name="codigoServicio"
                value={form.codigoServicio}
                onChange={handleChange}
                required
                className="w-full border px-3 py-2 rounded-lg"
              />
            </div>

            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                name="activo"
                checked={form.activo}
                onChange={handleChange}
              />
              <label>Activo</label>
            </div>
          </div>

          <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg">
            {modoEdicion ? "Actualizar Courier" : "Agregar Courier"}
          </button>

          {modoEdicion && (
            <button
              type="button"
              onClick={resetForm}
              className="ml-4 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
            >
              Cancelar
            </button>
          )}
        </form>

        {/* Tabla */}
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left font-semibold">ID</th>
                <th className="p-3 text-left font-semibold">Nombre</th>
                <th className="p-3 text-left font-semibold">Código</th>
                <th className="p-3 text-left font-semibold">Activo</th>
                <th className="p-3 text-left font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((c) => (
                <tr key={c.id} className="border-t">
                  <td className="p-3">{c.id}</td>
                  <td className="p-3">{c.nombre}</td>
                  <td className="p-3">{c.codigoServicio}</td>
                  <td className="p-3">
                    {c.activo ? (
                      <span className="text-green-600 font-bold">✔</span>
                    ) : (
                      <span className="text-red-600 font-bold">✘</span>
                    )}
                  </td>
                  <td className="p-3 flex gap-3">
                    <button
                      onClick={() => handleEditar(c)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleEliminar(c.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
