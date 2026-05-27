'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { adminLogin } from '@/lib/actions/admin';

interface LoginPanelProps {
  onLoginSuccess: () => void;
}

export default function LoginPanel({ onLoginSuccess }: LoginPanelProps) {
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;

    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await adminLogin(password);
      if (res.success) {
        onLoginSuccess();
      } else {
        setStatus('error');
        setErrorMsg(res.error || 'Invalid passcode.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMsg('Server connection failed.');
    }
  };

  return (
    <div className="min-h-screen bg-[#020205] flex items-center justify-center px-6 relative overflow-hidden">
      {/* Cyber Grid background overlay */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none z-0" />
      
      {/* Glow effects */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 glow-spotlight-blue opacity-15 pointer-events-none z-0" />
      <div className="absolute bottom-1/3 right-1/3 w-96 h-96 glow-spotlight-purple opacity-10 pointer-events-none z-0" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="glass-card max-w-md w-full p-8 rounded-2xl relative z-10 shadow-[0_0_50px_rgba(0,163,255,0.15)] border-white/5"
      >
        {/* Header */}
        <div className="text-center flex flex-col items-center gap-3.5 mb-8">
          <div className="w-12 h-12 rounded-xl bg-neon-blue/10 border border-neon-blue/30 flex items-center justify-center text-neon-blue shadow-[0_0_15px_rgba(0,163,255,0.2)]">
            <Lock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white tracking-wide">
              Admin Console
            </h1>
            <p className="text-xs text-gray-500 font-mono tracking-wider uppercase mt-1">
              Restricted Area • Authorization Required
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="passcode" className="text-xs font-mono uppercase tracking-wider text-gray-400">
              Admin Passcode
            </label>
            <div className="relative">
              <input
                type="password"
                id="passcode"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-neon-blue focus:outline-none text-center text-white placeholder-gray-600 transition-all text-lg tracking-widest font-mono"
              />
            </div>
          </div>

          {status === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl border border-red-500/20 bg-red-500/5 text-xs text-red-400 flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="mt-2 flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-cyan hover:from-neon-cyan hover:to-neon-blue text-sm font-semibold text-black shadow-[0_0_20px_rgba(0,163,255,0.2)] disabled:opacity-50 transition-all duration-300"
          >
            {status === 'submitting' ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                Authorizing...
              </>
            ) : (
              <>
                Open Dashboard <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Back Link */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-xs text-gray-500 hover:text-white transition-colors font-mono"
          >
            ← Back to Portfolio Site
          </a>
        </div>
      </motion.div>
    </div>
  );
}
