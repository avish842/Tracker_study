import { useLocation } from 'react-router-dom';
import { Bell, Search, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSettingsContext } from '../../context/SettingsContext';

const pageTitles = {
  '/': 'Dashboard',
  '/subjects': 'Subject Manager',
  '/planner': 'Daily Planner',
  '/revision': 'Revision Tracker',
  '/pyq': 'PYQ Manager',
  '/mock': 'Mock Tests',
  '/placement': 'Placement Tracker',
  '/analytics': 'Analytics',
  '/settings': 'Settings',
};

export default function Navbar() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const { globalSettings: settings } = useSettingsContext();
  const title = pageTitles[pathname] || settings?.siteName || 'Command Center';
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 md:px-6 py-3 flex items-center justify-between">
      <div>
        <h1 className="font-bold text-slate-800 text-lg leading-tight">{title}</h1>
        <p className="text-xs text-slate-400 hidden sm:block">{today}</p>
      </div>
      <div className="flex items-center gap-2">
        {user && (
          <div className="hidden sm:flex items-center mr-2 text-sm text-slate-600 font-medium">
            Hello, {user.name}
          </div>
        )}
        <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2 text-sm text-slate-400 w-48">
          <Search size={14} />
          <span>Search...</span>
        </div>
        <button className="p-2 rounded-xl hover:bg-slate-100 transition-colors relative">
          <Bell size={18} className="text-slate-500" />
        </button>
        <button 
          onClick={logout}
          className="p-2 rounded-xl hover:bg-red-50 text-slate-500 hover:text-red-500 transition-colors flex items-center gap-2 ml-1"
          title="Logout"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline text-sm font-medium">Logout</span>
        </button>
      </div>
    </header>
  );
}
