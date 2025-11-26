import { Facebook, Instagram, Twitter, Mail } from "lucide-react";

export default function FooterClient() {
  return (
    <footer className="bg-blue-700 text-white mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-10 text-sm">
        {/* Columna 1 */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-300">
            📚 Librería Online
          </h3>
          <p className="text-gray-200">
            Tu destino favorito para descubrir y comprar libros desde la
            comodidad de tu hogar.
          </p>
        </div>

        {/* Columna 2 */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-300">
            Enlaces rápidos
          </h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-yellow-300">Inicio</a></li>
            <li><a href="/productos" className="hover:text-yellow-300">Productos</a></li>
            <li><a href="/carrito" className="hover:text-yellow-300">Carrito</a></li>
            <li><a href="/perfil" className="hover:text-yellow-300">Mi Perfil</a></li>
          </ul>
        </div>

        {/* Columna 3 */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-300">
            Contáctanos
          </h3>
          <p className="flex items-center gap-2 mb-1">
            <Mail size={16} /> soporte@libreriaonline.com
          </p>
          <div className="flex gap-3 mt-3">
            <a href="#" className="hover:text-yellow-300"><Facebook size={18} /></a>
            <a href="#" className="hover:text-yellow-300"><Instagram size={18} /></a>
            <a href="#" className="hover:text-yellow-300"><Twitter size={18} /></a>
          </div>
        </div>
      </div>

      <div className="bg-blue-900 text-center text-gray-300 py-3 text-xs">
        © {new Date().getFullYear()} Librería Online — Todos los derechos reservados
      </div>
    </footer>
  );
}