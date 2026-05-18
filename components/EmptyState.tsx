'use client';

import { motion } from 'framer-motion';
import { Calendar, MessageSquare, Sparkles } from 'lucide-react';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="flex flex-col items-center justify-center py-24 text-center relative"
    >
      {/* Ambient glow */}
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(37, 211, 102, 0.06) 0%, rgba(124, 58, 237, 0.04) 50%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mb-8">
        <motion.div
          className="absolute inset-0 rounded-3xl"
          style={{ background: 'linear-gradient(135deg, #25D366, #7c3aed)', filter: 'blur(28px)' }}
          animate={{ opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="relative p-8 rounded-3xl"
          style={{
            background: 'rgba(15, 23, 42, 0.7)',
            border: '1px solid rgba(37, 211, 102, 0.12)',
            boxShadow: '0 0 40px rgba(37, 211, 102, 0.04)',
          }}
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className="flex items-center gap-5">
            <motion.div
              animate={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <MessageSquare className="w-12 h-12 text-slate-600" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <Calendar className="w-12 h-12 text-slate-600" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-xl font-bold text-slate-200 mb-2">No messages scheduled</h3>
        <div className="flex items-center justify-center gap-1.5 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400/50" />
          <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
            Schedule your first WhatsApp message using the button below
          </p>
          <Sparkles className="w-3.5 h-3.5 text-violet-400/50" />
        </div>
      </motion.div>
    </motion.div>
  );
}
