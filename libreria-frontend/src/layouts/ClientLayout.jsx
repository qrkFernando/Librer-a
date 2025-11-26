// src/layouts/ClientLayout.jsx
import { Outlet } from "react-router-dom";
import HeaderClient from "../pages/user/components/HeaderClient";
import FooterClient from "../pages/user/components/FooterClient";

export default function ClientLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* 🔹 Encabezado */}
      <HeaderClient />

      {/* 🔹 Contenido principal */}
      <main className="flex-grow container mx-auto px-4 py-6">
        <Outlet />
      </main>

      {/* 🔹 Pie de página */}
      <FooterClient />
    </div>
  );
}