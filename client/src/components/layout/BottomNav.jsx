import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, CalendarDays, RotateCcw, Briefcase } from 'lucide-react';

const items = [
  { to: '/', icon: LayoutDashboard, label: 'Home' },
  { to: '/subjects', icon: BookOpen, label: 'Subjects' },
  { to: '/planner', icon: CalendarDays, label: 'Planner' },
  { to: '/revision', icon: RotateCcw, label: 'Revision' },
  { to: '/placement', icon: Briefcase, label: 'Jobs' },
];

export default function BottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 flex safe-area-pb">
      {items.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex-1 flex flex-col items-center py-2 pt-3 text-xs font-medium transition-colors ${
              isActive ? 'text-primary-600' : 'text-slate-400'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon size={20} className={isActive ? 'text-primary-600' : 'text-slate-400'} />
              <span className="mt-0.5">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
