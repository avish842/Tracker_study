import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Palette, Bell, BellOff, Download, Upload, Trash2, LogOut } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import useAuthStore from '../store/authStore';
import useThemeStore from '../store/themeStore';
import { ANIMATION } from '../lib/constants';

export default function Settings() {
  const { logout } = useAuthStore();
  const themeStore = useThemeStore();
  const isDark = themeStore?.theme === 'dark';
  const toggleDark = themeStore?.toggleTheme || (() => {});

  const themeColors = [
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Violet', value: '#8b5cf6' },
    { name: 'Cyan', value: '#06b6d4' },
    { name: 'Emerald', value: '#10b981' },
    { name: 'Rose', value: '#f43f5e' },
    { name: 'Amber', value: '#f59e0b' },
  ];

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Settings</h1>
        <p className="text-sm text-slate-400 mt-1">Customize your experience</p>
      </div>

      {/* Appearance */}
      <Card hover={false}>
        <h3 className="font-semibold text-slate-100 mb-4 flex items-center gap-2">
          <Palette className="w-4 h-4 text-indigo-400" />
          Appearance
        </h3>

        <div className="space-y-4">
          {/* Dark Mode */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-200">Dark Mode</p>
              <p className="text-xs text-slate-400">Toggle dark/light theme</p>
            </div>
            <button
              onClick={toggleDark}
              className={`relative w-12 h-6 rounded-full transition-colors ${isDark ? 'bg-indigo-500' : 'bg-slate-600'}`}
            >
              <motion.div
                className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center"
                animate={{ x: isDark ? 26 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              >
                {isDark ? <Moon className="w-3 h-3 text-indigo-500" /> : <Sun className="w-3 h-3 text-amber-500" />}
              </motion.div>
            </button>
          </div>

          {/* Theme Color */}
          <div>
            <p className="text-sm font-medium text-slate-200 mb-2">Theme Color</p>
            <div className="flex gap-3">
              {themeColors.map((color) => (
                <button
                  key={color.name}
                  className="w-8 h-8 rounded-full ring-2 ring-offset-2 ring-offset-slate-900 transition-all hover:scale-110"
                  style={{ backgroundColor: color.value, ringColor: color.value === '#6366f1' ? color.value : 'transparent' }}
                  title={color.name}
                />
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card hover={false}>
        <h3 className="font-semibold text-slate-100 mb-4 flex items-center gap-2">
          <Bell className="w-4 h-4 text-indigo-400" />
          Notifications
        </h3>
        <div className="space-y-3">
          {[
            { label: 'Study Reminders', desc: 'Get reminded to study', enabled: true },
            { label: 'Goal Deadlines', desc: 'Notifications before deadlines', enabled: true },
            { label: 'Revision Alerts', desc: 'Spaced repetition reminders', enabled: true },
            { label: 'Achievement Unlocked', desc: 'When you earn a badge', enabled: false },
            { label: 'Weekly Summary', desc: 'Weekly study report', enabled: true },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-slate-200">{item.label}</p>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
              <button
                className={`relative w-10 h-5 rounded-full transition-colors ${item.enabled ? 'bg-indigo-500' : 'bg-slate-700'}`}
              >
                <motion.div
                  className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm"
                  initial={false}
                  animate={{ x: item.enabled ? 22 : 2 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Data */}
      <Card hover={false}>
        <h3 className="font-semibold text-slate-100 mb-4 flex items-center gap-2">
          <Download className="w-4 h-4 text-indigo-400" />
          Data Management
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-200">Export Data</p>
              <p className="text-xs text-slate-400">Download all your data as JSON</p>
            </div>
            <Button variant="secondary" size="sm" icon={Download}>Export</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-200">Import Data</p>
              <p className="text-xs text-slate-400">Import data from a backup file</p>
            </div>
            <Button variant="secondary" size="sm" icon={Upload}>Import</Button>
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card hover={false} className="!border-red-500/20">
        <h3 className="font-semibold text-red-400 mb-4">Danger Zone</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-200">Logout</p>
              <p className="text-xs text-slate-400">Sign out of your account</p>
            </div>
            <Button variant="danger" size="sm" icon={LogOut} onClick={() => { logout(); window.location.href = '/login'; }}>
              Logout
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-200">Delete Account</p>
              <p className="text-xs text-slate-400">Permanently delete all data</p>
            </div>
            <Button variant="danger" size="sm" icon={Trash2}>Delete</Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
