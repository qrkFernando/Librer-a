import { useState, useEffect, useRef } from "react";
import AuthService from "../../services/AuthService";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
    const navigate = useNavigate();
    const [correo, setCorreo] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [loading, setLoading] = useState(false);
    const [cooldown, setCooldown] = useState(0);
    const [colorIndex, setColorIndex] = useState(0);
    const intervalRef = useRef(null);

    const gradientColors = [
        "bg-blue-500",
        "bg-indigo-500",
        "bg-violet-500",
        "bg-fuchsia-500",
        "bg-rose-500",
    ];

    // 🎨 Ciclo de color suave
    useEffect(() => {
        const colorInterval = setInterval(() => {
            setColorIndex((prev) => (prev + 1) % gradientColors.length);
        }, 2000);
        return () => clearInterval(colorInterval);
    }, []);

    // 🕒 Temporizador
    useEffect(() => {
        if (cooldown > 0) {
            const timer = setInterval(() => {
                setCooldown((prev) => Math.max(prev - 1, 0));
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [cooldown]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!correo.trim()) {
            setMensaje("⚠️ Ingresa un correo válido.");
            return;
        }

        setLoading(true);
        setMensaje("");

        try {
            const res = await AuthService.resendOtp(correo);
            setMensaje(
                res.data.mensaje || "📧 Se envió un código de recuperación al correo."
            );
            setCooldown(60);

            // ✅ Redirige a ResetPassword y pasa el correo
            setTimeout(() => {
                navigate("/reset-password", { state: { correo } });
            }, 1500);
        } catch (err) {
            console.error(err);
            setMensaje("❌ No se pudo enviar el código. Verifica tu correo.");
        } finally {
            setLoading(false);
        }
    };

    const progress = ((60 - cooldown) / 60) * 100;
    const pulseEffect = cooldown <= 10 && cooldown > 0 ? "animate-pulse" : "";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 to-blue-300">
            <div className="bg-white shadow-2xl rounded-2xl p-8 w-96 text-center transition-all duration-500">
                <h1 className="text-2xl font-bold text-blue-700 mb-4">
                    Recuperar cuenta
                </h1>

                <p className="text-gray-600 mb-6">
                    Ingresa tu correo para recibir un código de recuperación.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="email"
                        placeholder="Correo electrónico"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        className="w-full border rounded-lg p-2 focus:ring focus:ring-blue-300 outline-none text-center"
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading || cooldown > 0}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                        {loading
                            ? "Enviando..."
                            : cooldown > 0
                                ? `Reenviar en ${cooldown}s`
                                : "Enviar código"}
                    </button>
                </form>

                {/* 🔹 Barra de progreso */}
                {cooldown > 0 && (
                    <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div
                                className={`h-2 ${gradientColors[colorIndex]} ${pulseEffect} transition-all duration-1000 ease-linear`}
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                )}

                {/* Mensajes dinámicos */}
                {mensaje && (
                    <p
                        className={`mt-4 text-sm ${mensaje.startsWith("📧")
                                ? "text-blue-600"
                                : mensaje.startsWith("⚠️")
                                    ? "text-yellow-600"
                                    : mensaje.startsWith("❌")
                                        ? "text-red-500"
                                        : "text-green-600"
                            }`}
                    >
                        {mensaje}
                    </p>
                )}

                <p className="text-center text-sm mt-6 text-gray-500">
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
