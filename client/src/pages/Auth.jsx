import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, Sparkles, BookOpen, Target, BarChart3, Trophy } from 'lucide-react';
import Button from '../components/ui/Button';
import useAuthStore from '../store/authStore';
import { ANIMATION } from '../lib/constants';

const features = [
  { icon: BookOpen, title: 'Track Studies', desc: 'Organize subjects, topics, and skills' },
  { icon: Target, title: 'Set Goals', desc: 'Daily, weekly, and monthly goals' },
  { icon: BarChart3, title: 'Analytics', desc: 'Detailed study insights and trends' },
  { icon: Trophy, title: 'Achievements', desc: 'Earn badges and XP as you learn' },
];

import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const { login, isAuthenticated } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleDemoLogin = async () => {
    setIsLoading(true);
    // Simulate login with demo user
    setTimeout(() => {
      login(
        {
          _id: 'demo-user-001',
          name: 'Demo User',
          email: 'demo@novatrack.app',
          avatar: null,
          role: 'user',
          xp: 2450,
          level: 3,
          currentStreak: 7,
          longestStreak: 14,
        },
        'demo-access-token'
      );
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-violet-500/10 rounded-full blur-[128px]" />

      <motion.div
        {...ANIMATION.slideUp}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 12, delay: 0.1 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-4 shadow-lg shadow-indigo-500/25"
          >
            <Sparkles className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-black gradient-primary-text">NovaTrack</h1>
          <p className="text-slate-400 mt-2 text-sm">Your personal study & skill tracker</p>
        </div>

        {/* Card */}
        <div className="glass-card p-8">
          <h2 className="text-xl font-semibold text-slate-100 text-center mb-2">Welcome back</h2>
          <p className="text-sm text-slate-400 text-center mb-8">Sign in to continue your learning journey</p>

          {/* Google Sign In */}
          <Button
            variant="secondary"
            size="lg"
            className="w-full mb-3"
            onClick={handleDemoLogin}
            isLoading={isLoading}
            icon={LogIn}
          >
            Continue with Google
          </Button>

          <Button
            variant="ghost"
            size="lg"
            className="w-full"
            onClick={handleDemoLogin}
            disabled={isLoading}
          >
            Try Demo Account
          </Button>

          <div className="mt-6 pt-6 border-t border-white/5">
            <p className="text-[11px] text-slate-500 text-center">
              By continuing, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="glass-card p-4 text-center"
            >
              <f.icon className="w-5 h-5 text-indigo-400 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-200">{f.title}</p>
              <p className="text-[10px] text-slate-500 mt-0.5">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
