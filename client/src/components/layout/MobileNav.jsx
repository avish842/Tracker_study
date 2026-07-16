import React from 'react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';

// Example MobileNav for a bottom tab bar design
const MobileNav = ({ className }) => {
  const tabs = [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'Timer', href: '/timer', icon: ClockIcon },
    { name: 'Notes', href: '/notes', icon: DocumentTextIcon },
  ];

  return (
    <div className={clsx('fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/80 pb-safe pt-2 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80 sm:hidden', className)}>
      <div className="flex justify-around">
        {tabs.map((tab) => (
          <NavLink
            key={tab.name}
            to={tab.href}
            className={({ isActive }) =>
              clsx(
                'flex flex-col items-center justify-center w-full px-2 py-1 transition-colors',
                isActive ? 'text-primary-600 dark:text-primary-400' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              )
            }
          >
            {({ isActive }) => (
              <>
                <tab.icon className={clsx('h-6 w-6 mb-1', isActive ? 'opacity-100' : 'opacity-80')} />
                <span className="text-[10px] font-medium">{tab.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

function HomeIcon(props) {
    return <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>;
}
function ClockIcon(props) {
    return <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
}
function DocumentTextIcon(props) {
    return <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>;
}

export default MobileNav;
