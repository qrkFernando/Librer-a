import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AuthService from "../../services/AuthService";
import { Eye, EyeOff } from "lucide-react";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  // 👇 recibe el correo enviado desde ForgotPassword
  const correoInicial = location.state?.correo || "";

  const [form, setForm] = useState({
    correo: correoInicial,
    codigo: "",
    nuevaPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");
    setError("");
    setLoading(true);

    try {
      const res = await AuthService.resetPassword(form);
      setMensaje(res.data.mensaje || "Contraseña actualizada correctamente ✅");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(
        err.response?.data?.mensaje ||
          "Error al restablecer la contraseña. Inténtalo de nuevo."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 to-blue-300">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-96">
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Restablecer contraseña
        </h1>

        {/* 👇 Mensaje informativo cuando viene desde ForgotPassword */}
        {correoInicial && (
          <p className="text-center text-sm text-gray-600 mb-4">
            Se envió un código a{" "}
            <span className="font-semibold text-blue-600">{correoInicial}</span>.
            Ingresa el código y tu nueva contraseña.
          </p>
        )}

        {mensaje && <p className="text-green-600 text-center mb-4">{mensaje}</p>}
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Campo correo */}
          <input
            type="email"
            name="correo"
            placeholder="Correo electrónico"
            value={form.correo}
            onChange={handleChange}
            className={`w-full border rounded-lg p-2 focus:ring focus:ring-blue-300 outline-none ${
              correoInicial ? "bg-gray-100 cursor-not-allowed" : ""
            }`}
            required
            readOnly={!!correoInicial} // 👈 bloquea si viene del Forgot
          />

          {/* Campo código */}
          <input
            type="text"
            name="codigo"
            placeholder="Código de verificación"
            value={form.codigo}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring focus:ring-blue-300 outline-none"
            required
          />

          {/* Campo contraseña */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="nuevaPassword"
              placeholder="Nueva contraseña"
              value={form.nuevaPassword}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 pr-10 focus:ring focus:ring-blue-300 outline-none"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-blue-500"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Botón */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {loading ? "Actualizando..." : "Actualizar contraseña"}
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-gray-500">
          <span
            onClick={() => navigate("/login")}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Volver al inicio de sesión
          </span>
        </p>
      </div>
    </div>
  );
}
