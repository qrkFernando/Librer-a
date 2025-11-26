import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AuthService from "../../services/AuthService";

export default function VerifyEmail() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const correo = state?.correo || "tu correo registrado";
  const [codigo, setCodigo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(60);
  const [colorIndex, setColorIndex] = useState(0);
  const intervalRef = useRef(null);

  // Colores suaves que combinan con tu paleta
  const gradientColors = [
    "bg-blue-500",
    "bg-indigo-500",
    "bg-violet-500",
    "bg-fuchsia-500",
    "bg-rose-500",
  ];

  // 🕒 Temporizador descendente
  useEffect(() => {
    let mounted = true;
    if (mounted && !intervalRef.current) {
      startCooldown();
    }
    return () => {
      mounted = false;
      stopCooldown();
    };
  }, []);

  // 🎨 Cambio de color fluido
  useEffect(() => {
    const colorInterval = setInterval(() => {
      setColorIndex((prev) => (prev + 1) % gradientColors.length);
    }, 2000); // cambia color cada 2 segundos
    return () => clearInterval(colorInterval);
  }, []);

  const startCooldown = () => {
    stopCooldown();
    setCooldown(60);
    intervalRef.current = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopCooldown = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setMensaje("");
    setLoading(true);

    try {
      const res = await AuthService.verifyEmail(codigo);
      setMensaje(res.data.message || "✅ Correo verificado correctamente.");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      console.error(err);
      setMensaje("❌ Código inválido o expirado.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setMensaje("");
    setLoading(true);
    try {
      const res = await AuthService.resendOtp(correo);
      setMensaje(res.data.mensaje || "📧 Se ha reenviado un nuevo código.");
      startCooldown();
    } catch (err) {
      console.error(err);
      setMensaje("❌ No se pudo reenviar el código.");
    } finally {
      setLoading(false);
    }
  };

  // 📉 Progreso visual
  const progress = ((60 - cooldown) / 60) * 100;

  // 💓 Efecto de latido si quedan menos de 10 s
  const pulseEffect = cooldown <= 10 ? "animate-pulse" : "";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 to-blue-300">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-96 text-center transition-all duration-500">
        <h1 className="text-2xl font-bold text-blue-700 mb-4">
          Verifica tu correo
        </h1>

        <p className="text-gray-600 mb-6">
          Hemos enviado un código a <br />
          <span className="font-semibold text-blue-600">{correo}</span>
        </p>

        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            placeholder="Ingresa el código de verificación"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            className="w-full border rounded-lg p-2 text-center focus:ring focus:ring-blue-300 outline-none"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {loading ? "Verificando..." : "Verificar código"}
          </button>
        </form>

        {/* 🕒 Contador con barra animada */}
        <div className="mt-6">
          {cooldown > 0 ? (
            <>
              <p className="text-gray-500 text-sm mb-1">
                Reenviar código en{" "}
                <span className="font-semibold text-blue-700">
                  00:{String(cooldown).padStart(2, "0")}
                </span>
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-2 ${gradientColors[colorIndex]} ${pulseEffect} transition-all duration-1000 ease-linear`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </>
          ) : (
            <button
              onClick={handleResend}
              disabled={loading}
              className="text-blue-600 hover:underline text-sm disabled:opacity-50"
            >
              Reenviar código
            </button>
          )}
        </div>

        {/* Mensajes dinámicos */}
        {mensaje && (
          <p
            className={`mt-4 text-sm ${
              mensaje.startsWith("✅")
                ? "text-green-600"
                : mensaje.startsWith("📧")
                ? "text-blue-600"
                : "text-red-500"
            }`}
          >
            {mensaje}
          </p>
        )}
      </div>
    </div>
  );
}
