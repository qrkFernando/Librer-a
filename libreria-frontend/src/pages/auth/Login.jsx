import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthService from "../../services/AuthService";
import { useAuth } from "../../hooks/useAuth";
import { Eye, EyeOff, X } from "lucide-react";
import libroFondo from "../../assets/libro-centro.png";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [form, setForm] = useState({ identificador: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await AuthService.login(form);
      const { data } = await AuthService.me();
      setUser(data);
      localStorage.setItem("usuarioId", data.id);

      if (data.roles.includes("ADMIN")) navigate("/admin/dashboard");
      else navigate("/user/profile");
    } catch (err) {
      setError("Credenciales inválidas o cuenta no verificada.");
    }
  };

  const cerrarLogin = () => navigate("/user/profile");

  return (
    <div
      className="
        fixed inset-0 
        bg-gradient-to-br from-blue-700 via-blue-500 to-cyan-400 
        flex justify-center items-center z-50 
        backdrop-blur-md
      "
    >
      {/* Contenedor principal del libro + login */}
      <div className="relative flex items-center justify-center">

        {/* Fondo del libro */}
        <img
          src={libroFondo}
          alt="Libro de fondo"
          className="
            w-[750px] max-w-[92vw]
            opacity-95 
            drop-shadow-[0_25px_60px_rgba(0,0,0,0.45)]
            animate-bookFloat
          "
        />

        {/* FORMULARIO DENTRO DEL LIBRO */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="
              relative
              bg-white/95 backdrop-blur-xl
              px-8 py-9 w-[380px] max-w-[80vw]
              rounded-2xl shadow-[0_18px_45px_rgba(15,23,42,0.35)]
              border border-white/60
            "
          >

            {/* === X DENTRO DEL LIBRO === */}
            <button
              onClick={cerrarLogin}
              className="
                absolute top-3 right-3 
                text-gray-600 hover:text-red-500 
                transition
              "
            >
              <X size={26} />
            </button>

            <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
              Iniciar Sesión
            </h1>

            {error && (
              <p className="text-red-500 text-center text-sm mb-4">{error}</p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="identificador"
                placeholder="Correo o usuario"
                value={form.identificador}
                onChange={handleChange}
                className="
                  w-full border rounded-lg p-2.5 
                  focus:ring-2 focus:ring-blue-300 
                  outline-none text-sm
                "
                required
              />

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Contraseña"
                  value={form.password}
                  onChange={handleChange}
                  className="
                    w-full border rounded-lg p-2.5 pr-10 
                    focus:ring-2 focus:ring-blue-300 
                    outline-none text-sm
                  "
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-blue-500"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <button
                type="submit"
                className="
                  w-full bg-blue-600 text-white 
                  py-2.5 rounded-lg 
                  hover:bg-blue-700 
                  transition font-medium
                "
              >
                Entrar
              </button>
            </form>

            <p className="text-center text-sm mt-4 text-gray-600">
              ¿No tienes cuenta?{" "}
              <Link
                to="/register"
                className="text-blue-600 hover:underline font-medium"
              >
                Regístrate
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
