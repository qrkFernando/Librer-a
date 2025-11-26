import { useEffect, useState, useMemo } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import AdminService from "../../services/AdminService";
import { Search, CheckCircle, XCircle, ArrowUpDown } from "lucide-react";

export default function OtpAuditLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortAsc, setSortAsc] = useState(false);
  const logsPerPage = 8;

  // 🔹 Fetch inicial
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const { data } = await AdminService.getOtpLogs();
        console.log("🧩 Datos recibidos del backend:", data);

        if (Array.isArray(data)) {
          setLogs(data);
        } else {
          console.warn("⚠️ El backend no devolvió un array:", data);
          setLogs([]);
        }
      } catch (err) {
        console.error("❌ Error al obtener logs:", err);
        setLogs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, []);

  // 🔹 Filtro + Ordenamiento
  const filteredLogs = useMemo(() => {
    const result = logs.filter((log) => {
      const correo =
        log.usuario?.correo?.toLowerCase() || log.correo?.toLowerCase() || "";
      const ip = log.ipOrigen?.toLowerCase() || "";
      return (
        correo.includes(search.toLowerCase()) ||
        ip.includes(search.toLowerCase())
      );
    });

    return result.sort((a, b) =>
      sortAsc
        ? new Date(a.fechaSolicitud) - new Date(b.fechaSolicitud)
        : new Date(b.fechaSolicitud) - new Date(a.fechaSolicitud)
    );
  }, [logs, search, sortAsc]);

  // 🔹 Paginación
  const totalPages = Math.ceil(filteredLogs.length / logsPerPage);
  const paginatedLogs = filteredLogs.slice(
    (page - 1) * logsPerPage,
    page * logsPerPage
  );

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  return (
    <AdminLayout username="admin"> {/* 👈 AQUÍ envolvemos toda la vista */}
      <div className="bg-white shadow-xl rounded-2xl p-6 transition-all">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">
          Auditoría de Códigos OTP 📜
        </h1>

        {/* 🔍 Barra de búsqueda */}
        <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 mb-6 shadow-inner">
          <Search className="text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Buscar por correo o IP..."
            className="ml-2 w-full bg-transparent outline-none text-gray-700"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* ⏳ Estado de carga */}
        {loading ? (
          <p className="text-center text-gray-600 animate-pulse">
            Cargando registros...
          </p>
        ) : filteredLogs.length === 0 ? (
          <p className="text-center text-gray-600">
            No se encontraron registros.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-100 text-blue-700">
                  <th className="p-3 text-left">Correo</th>
                  <th className="p-3 text-left">Código</th>
                  <th className="p-3 text-left">IP Origen</th>
                  <th
                    className="p-3 text-left cursor-pointer select-none hover:bg-blue-200 transition-colors"
                    onClick={() => setSortAsc(!sortAsc)}
                  >
                    Fecha{" "}
                    <ArrowUpDown
                      size={16}
                      className="inline-block ml-1 text-blue-600"
                    />
                  </th>
                  <th className="p-3 text-center">Estado</th>
                </tr>
              </thead>
              <tbody>
                {paginatedLogs.map((log) => (
                  <tr
                    key={log.id}
                    className="border-b hover:bg-blue-50 transition-all duration-200"
                  >
                    <td className="p-3">
                      {log.usuario?.correo || log.correo || "—"}
                    </td>
                    <td className="p-3 font-mono">{log.codigo}</td>
                    <td className="p-3">{log.ipOrigen || "—"}</td>
                    <td className="p-3">
                      {new Date(log.fechaSolicitud).toLocaleString()}
                    </td>
                    <td className="p-3 text-center">
                      {log.exitoso ? (
                        <span className="inline-flex items-center gap-1 text-green-600 font-semibold">
                          <CheckCircle size={16} /> Exitoso
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-red-500 font-semibold">
                          <XCircle size={16} /> Fallido
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* 🔸 Controles de paginación */}
            <div className="flex justify-center items-center mt-6 gap-2">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className="px-3 py-1 bg-blue-100 rounded-lg text-blue-700 hover:bg-blue-200 disabled:opacity-40"
              >
                ⬅️
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => handlePageChange(i + 1)}
                  className={`px-3 py-1 rounded-lg ${
                    page === i + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
                className="px-3 py-1 bg-blue-100 rounded-lg text-blue-700 hover:bg-blue-200 disabled:opacity-40"
              >
                ➡️
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
