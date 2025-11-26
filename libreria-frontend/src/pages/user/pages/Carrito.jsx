import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";   // 👈 IMPORTANTE
import { useCarrito } from "../../../context/CarritoContext";
import { Trash2, CreditCard, Lock } from "lucide-react";

export default function Carrito() {
  const navigate = useNavigate();  // 👈 ACTIVAR NAVEGACIÓN

  const {
    carrito,
    eliminarDelCarrito,
    vaciarCarrito,
    total,
    realizarCompra,
  } = useCarrito();

  const [metodoEnvio, setMetodoEnvio] = useState("DELIVERY");
  const [metodoPago, setMetodoPago] = useState("TARJETA_CREDITO");
  const [mostrarFormularioPago, setMostrarFormularioPago] = useState(false);
  const [procesando, setProcesando] = useState(false);
  
  // Datos de tarjeta
  const [datosTarjeta, setDatosTarjeta] = useState({
    numero: "",
    nombre: "",
    vencimiento: "",
    cvv: "",
  });

  // 👇 ABRIR FORMULARIO DE PAGO
  const handleIniciarCompra = () => {
    // Validar campos requeridos de tarjeta
    const { numero, nombre, vencimiento, cvv } = datosTarjeta;
    if (!numero || !nombre || !vencimiento || !cvv) {
      alert("⚠️ Por favor completa todos los datos de la tarjeta");
      return;
    }
    
    // Validaciones básicas
    if (numero.replace(/\s/g, '').length !== 16) {
      alert("⚠️ El número de tarjeta debe tener 16 dígitos");
      return;
    }
    
    if (cvv.length !== 3) {
      alert("⚠️ El CVV debe tener 3 dígitos");
      return;
    }
    
    setMostrarFormularioPago(true);
  };

  // 👇 PROCESAR COMPRA
  const handleConfirmarCompra = async () => {
    setProcesando(true);
    try {
      // Simular procesamiento de pago
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      await realizarCompra(metodoPago, metodoEnvio);
      
      // Limpiar formulario
      setDatosTarjeta({
        numero: "",
        nombre: "",
        vencimiento: "",
        cvv: "",
      });
      setMostrarFormularioPago(false);
      
      alert("✅ ¡Compra realizada exitosamente!");
      navigate("/historial");  // 👈 REDIRIGIR AL HISTORIAL
    } catch (error) {
      console.error("Error al completar la compra:", error);
      alert("❌ Ocurrió un error al procesar la compra.");
    } finally {
      setProcesando(false);
    }
  };

  const formatearNumeroTarjeta = (valor) => {
    // Remover caracteres no numéricos
    const limpio = valor.replace(/\D/g, '');
    // Agregar espacios cada 4 dígitos
    return limpio.replace(/(\d{4})(?=\d)/g, '$1 ').slice(0, 19);
  };

  const formatearVencimiento = (valor) => {
    const limpio = valor.replace(/\D/g, '');
    if (limpio.length >= 2) {
      return limpio.slice(0, 2) + '/' + limpio.slice(2, 4);
    }
    return limpio;
  };

  const handleCambioTarjeta = (campo, valor) => {
    if (campo === 'numero') {
      valor = formatearNumeroTarjeta(valor);
    } else if (campo === 'vencimiento') {
      valor = formatearVencimiento(valor);
    } else if (campo === 'cvv') {
      valor = valor.replace(/\D/g, '').slice(0, 3);
    }
    
    setDatosTarjeta(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  if (carrito.length === 0)
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-gray-600">
        <p className="text-xl mb-4">🛒 Tu carrito está vacío</p>
        <Link
          to="/productos"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
        >
          Ir a la tienda
        </Link>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-8">Tu Carrito</h1>

      <div className="space-y-4">
        {carrito.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.imagen}
                alt={item.titulo}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div>
                <h2 className="font-semibold text-lg text-gray-800">
                  {item.titulo}
                </h2>
                <p className="text-sm text-gray-500">{item.autor}</p>
                <p className="text-blue-600 font-medium">
                  {item.precio} {item.moneda} x {item.cantidad}
                </p>
              </div>
            </div>

            <button
              onClick={() => eliminarDelCarrito(item.id)}
              className="text-red-600 hover:text-red-800 transition"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 space-y-6">
        {/* Método de envío */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Método de Envío</h2>
          <select
            value={metodoEnvio}
            onChange={(e) => setMetodoEnvio(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full"
          >
            <option value="DELIVERY">Delivery a domicilio</option>
            <option value="RECOJO">Recojo en tienda</option>
          </select>
        </div>

        {/* Método de pago */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Método de Pago</h2>
          <select
            value={metodoPago}
            onChange={(e) => setMetodoPago(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full"
          >
            <option value="TARJETA_CREDITO">Tarjeta de Crédito</option>
            <option value="TARJETA_DEBITO">Tarjeta de Débito</option>
          </select>
        </div>

        <p className="text-2xl font-semibold text-right text-gray-800">
          Total: <span className="text-blue-700">{total.toFixed(2)} PEN</span>
        </p>

        {/* Formulario de datos de tarjeta */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <CreditCard size={20} />
            Datos de la tarjeta
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Número de tarjeta
              </label>
              <input
                type="text"
                value={datosTarjeta.numero}
                onChange={(e) => handleCambioTarjeta('numero', e.target.value)}
                placeholder="1234 5678 9012 3456"
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                maxLength="19"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre en la tarjeta
              </label>
              <input
                type="text"
                value={datosTarjeta.nombre}
                onChange={(e) => handleCambioTarjeta('nombre', e.target.value.toUpperCase())}
                placeholder="JUAN PÉREZ"
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                MM/AA
              </label>
              <input
                type="text"
                value={datosTarjeta.vencimiento}
                onChange={(e) => handleCambioTarjeta('vencimiento', e.target.value)}
                placeholder="12/28"
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                maxLength="5"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CVV
              </label>
              <input
                type="password"
                value={datosTarjeta.cvv}
                onChange={(e) => handleCambioTarjeta('cvv', e.target.value)}
                placeholder="123"
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                maxLength="3"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button
            onClick={vaciarCarrito}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Vaciar carrito
          </button>
          
          {!mostrarFormularioPago ? (
            <button
              onClick={handleIniciarCompra}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Procesar pago
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => setMostrarFormularioPago(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
                disabled={procesando}
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmarCompra}
                disabled={procesando}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2"
              >
                {procesando ? (
                  <>
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                    Procesando...
                  </>
                ) : (
                  <>
                    <Lock size={18} />
                    Confirmar Compra
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {mostrarFormularioPago && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-2 text-green-700">
              <Lock size={18} />
              <p className="text-sm font-medium">
                🔒 Conexión segura - Tus datos están protegidos
              </p>
            </div>
            <p className="text-sm text-green-600 mt-1">
              Al confirmar la compra se procesará el pago de {total.toFixed(2)} {carrito[0]?.moneda || "PEN"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
