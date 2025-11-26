import { Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import VerifyEmail from "./pages/auth/VerifyEmail";

import AdminDashboard from "./pages/admin/AdminDashboard";
import OtpAuditLogs from "./pages/admin/OtpAuditLogs";
import BookManager from "./pages/admin/BookManager";
import CategoryList from "./pages/admin/CategoryList";
import CourierManager from "./pages/admin/CourierManager"; // ← NUEVO
import UserManager from "./pages/admin/UserManager";
import OrderManager from "./pages/admin/OrderManager";

import ClientLayout from "./layouts/ClientLayout";

import Home from "./pages/user/pages/profile";
import Productos from "./pages/user/pages/Productos";
import ProductoDetalle from "./pages/user/pages/ProductoDetalle";
import Carrito from "./pages/user/pages/Carrito";
import Perfil from "./pages/user/pages/Perfil";
import Categorias from "./pages/user/pages/Categoria";

import { CarritoProvider } from "./context/CarritoContext";
import HistorialPedidos from "./pages/user/pages/HistorialPedidos";

export default function App() {
  return (
    <CarritoProvider>
      <Routes>
        {/* 🔹 Rutas públicas SIN LAYOUT */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* 🔹 Rutas cliente con layout */}
        <Route path="/" element={<ClientLayout />}>
          <Route index element={<Home />} />
          <Route path="user/profile" element={<Home />} />
          <Route path="productos" element={<Productos />} />
          <Route path="producto/:id" element={<ProductoDetalle />} />
          <Route path="carrito" element={<Carrito />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="categorias" element={<Categorias />} />
          <Route path="historial" element={<HistorialPedidos />} />
        </Route>

        {/* 🔹 Rutas admin */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/otp-logs" element={<OtpAuditLogs />} />
        <Route path="/admin/libros" element={<BookManager />} />
        <Route path="/admin/categorias" element={<CategoryList />} />
        <Route path="/admin/usuarios" element={<UserManager />} />
        <Route path="/admin/pedidos" element={<OrderManager />} />

        {/* 🔹 NUEVA RUTA ADMIN: Transportistas */}
        <Route path="/admin/couriers" element={<CourierManager />} />

      </Routes>
    </CarritoProvider>
  );
}
