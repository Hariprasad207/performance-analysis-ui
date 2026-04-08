import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white text-blue-700 rounded-xl flex items-center justify-center font-bold text-xl">📊</div>
          <h1 className="text-2xl font-bold">Company Analysis</h1>
        </div>

        <div className="flex gap-8 text-lg">
          <Link to="/" className="hover:text-blue-200 transition">Upload Data</Link>
          <Link to="/dashboard" className="hover:text-blue-200 transition">Dashboard</Link>
        </div>

        <div className="text-sm opacity-75">
          Backend: FastAPI + MongoDB
        </div>
      </div>
    </nav>
  );
}