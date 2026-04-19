import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home } from 'lucide-react';

export function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans flex flex-col overflow-hidden">
      {!isHome && (
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center shadow-sm z-10 shrink-0">
          <Link to="/" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
            <Home size={20} />
            <span className="font-semibold">Home</span>
          </Link>
          <div className="mx-4 w-px h-6 bg-slate-200"></div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-500 bg-clip-text text-transparent">
             Data Structures Simulator
          </h1>
        </header>
      )}
      <main className="flex-1 overflow-y-auto relative">
        <Outlet />
      </main>
    </div>
  );
}
