import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettingsContext } from '../../context/SettingsContext';
import {
  LayoutDashboard, BookOpen, CalendarDays, RotateCcw,
  FileText, BarChart3, Briefcase, TrendingUp, Settings, Zap
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/subjects', label: 'Subjects', icon: BookOpen },
  { to: '/planner', label: 'Planner', icon: CalendarDays },
  { to: '/revision', label: 'Revision', icon: RotateCcw },
  { to: '/pyq', label: 'PYQ', icon: FileText },
  { to: '/mock', label: 'Mock Tests', icon: BarChart3 },
  { to: '/placement', label: 'Placement', icon: Briefcase },
  { to: '/analytics', label: 'Analytics', icon: TrendingUp },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const { globalSettings: settings } = useSettingsContext();
  const siteNameParts = (settings?.siteName || 'GATE Command Center 2027').split(' ');
  const mainName = siteNameParts.slice(0, Math.ceil(siteNameParts.length / 2)).join(' ');
  const subName = siteNameParts.slice(Math.ceil(siteNameParts.length / 2)).join(' ');

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-100 h-screen sticky top-0 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-slate-100">
        <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center shrink-0">
          <Zap size={20} className="text-white" />
        </div>
        <div>
          <div className="font-bold text-slate-800 text-sm leading-tight">{mainName}</div>
          <div className="text-xs text-slate-400 font-medium">{subName}</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto custom-scroll py-4 px-3 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} className={isActive ? 'text-primary-600' : 'text-slate-400'} />
                <span>{label}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-indicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-600"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-100">
        <div className="text-xs text-slate-400 text-center">GATE 2027 • Stay Focused 🎯</div>
      </div>
    </aside>
  );
}
