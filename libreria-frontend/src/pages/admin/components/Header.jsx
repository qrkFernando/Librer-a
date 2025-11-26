export default function Header({ username }) {
  return (
    <header className="flex justify-between items-center bg-white shadow p-4 rounded-lg">
      <h2 className="text-xl font-semibold text-gray-700">Panel de Administración</h2>
      <div className="text-gray-600 text-sm">
        Bienvenido, <span className="font-semibold">{username}</span> 👑
      </div>
    </header>
  );
}
