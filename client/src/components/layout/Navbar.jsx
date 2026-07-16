import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, Command } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useUIStore from '../../store/uiStore';
import Avatar from '../ui/Avatar';

const Navbar = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { setCommandPaletteOpen, unreadCount } = useUIStore();

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-x-4 border-b border-white/5 bg-[rgba(15,23,42,0.6)] backdrop-blur-xl px-4 sm:px-6">
      {/* Mobile menu */}
      <button
        type="button"
        className="p-2 text-slate-400 hover:text-white transition-colors md:hidden"
        onClick={onMenuClick}
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="h-5 w-px bg-white/10 md:hidden" />

      <div className="flex flex-1 items-center gap-x-4">
        {/* Search */}
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="flex items-center gap-2 flex-1 max-w-md h-9 px-3 rounded-xl bg-white/[0.03] border border-white/5 text-sm text-slate-500 hover:bg-white/[0.06] hover:border-white/10 transition-all cursor-pointer"
        >
          <Search className="w-4 h-4 shrink-0" />
          <span className="flex-1 text-left truncate">Search or jump to...</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/5 text-[10px] font-medium text-slate-500 border border-white/10">
            <Command className="w-3 h-3" />K
          </kbd>
        </button>
        
        <div className="flex items-center gap-x-3">
          {/* Notifications */}
          <button
            onClick={() => navigate('/notifications')}
            className="relative p-2 text-slate-400 hover:text-white transition-colors"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-indigo-500 ring-2 ring-slate-900" />
            )}
          </button>

          <div className="hidden sm:block h-5 w-px bg-white/10" />

          {/* Profile */}
          <button
            onClick={() => navigate('/profile')}
            className="flex items-center gap-3 p-1 rounded-lg hover:bg-white/5 transition-colors"
          >
            <Avatar src={user?.avatar} alt={user?.name} fallback={user?.name?.[0]} className="w-7 h-7 text-xs" />
            <span className="hidden sm:block text-sm font-medium text-slate-200">
              {user?.name?.split(' ')[0]}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
