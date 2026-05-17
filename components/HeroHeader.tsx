'use client';

import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

export function HeroHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="text-center py-12 pb-8"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center gap-4 mb-4"
      >
        <div className="relative">
          <div
            className="absolute inset-0 rounded-2xl blur-xl opacity-60"
            style={{ background: '#7c3aed' }}
          />
          <div
            className="relative p-3.5 rounded-2xl backdrop-blur-sm"
            style={{
              background: 'rgba(124, 58, 237, 0.18)',
              border: '1px solid rgba(124, 58, 237, 0.35)',
            }}
          >
            <MessageSquare className="w-9 h-9 text-violet-400" />
          </div>
        </div>

        <h1
          className="text-5xl sm:text-6xl font-bold tracking-tight"
          style={{
            background: 'linear-gradient(135deg, #a78bfa 0%, #c084fc 40%, #e879f9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          WA Scheduler
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-slate-400 text-lg"
      >
        Schedule and automate your WhatsApp messages with ease
      </motion.p>
    </motion.header>
  );
}
