import Sidebar from "../pages/admin/components/Sidebar";
import Header from "../pages/admin/components/Header";
import StatsCard from "../pages/admin/components/StatsCard";

export default function AdminLayout({ children, username = "admin" }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Contenido principal */}
      <main className="flex-1 p-6">
        <Header username={username} />

        <div className="mt-6">{children}</div>
      </main>
    </div>
  );
}
