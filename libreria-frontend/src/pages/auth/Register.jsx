import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import AuthService from "../../services/AuthService";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombreUsuario: "",
    correo: "",
    telefono: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // 👁️ Estado del ojo

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const res = await AuthService.register(form);
      setSuccess(res.data.mensaje || "Usuario registrado correctamente 🎉");

      // 👇 redirige y pasa el correo al componente de verificación
      setTimeout(() => {
        navigate("/verify-email", { state: { correo: form.correo } });
      }, 1500);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.mensaje ||
          "Ocurrió un error durante el registro. Intenta nuevamente."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 to-blue-300">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-96">
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Crear cuenta
        </h1>

        {error && (
          <p className="text-red-500 text-center text-sm mb-4">{error}</p>
        )}
        {success && (
          <p className="text-green-600 text-center text-sm mb-4">{success}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="nombreUsuario"
            placeholder="Nombre de usuario"
            value={form.nombreUsuario}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring focus:ring-blue-300 outline-none"
            required
          />

          <input
            type="email"
            name="correo"
            placeholder="Correo electrónico"
            value={form.correo}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring focus:ring-blue-300 outline-none"
            required
          />

          <input
            type="tel"
            name="telefono"
            placeholder="Teléfono"
            value={form.telefono}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring focus:ring-blue-300 outline-none"
            required
          />

          {/* 👁️ Campo de contraseña con icono para mostrar/ocultar */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Contraseña"
              value={form.password}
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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {loading ? "Registrando..." : "Registrarse"}
          </button>
        </form>

        {/* 🔗 Enlace para recuperar cuenta */}
        <p className="text-center text-sm mt-3">
          <Link
            to="/forgot-password"
            className="text-blue-600 hover:underline"
          >
            ¿Olvidaste tu contraseña?
          </Link>
        </p>

        <p className="text-center text-sm mt-4 text-gray-500">
          ¿Ya tienes cuenta?{" "}
          <Link
            to="/login"
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
