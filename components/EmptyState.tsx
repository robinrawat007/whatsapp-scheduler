'use client';

import { motion } from 'framer-motion';
import { Calendar, MessageSquare } from 'lucide-react';

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="relative mb-6">
        <div
          className="absolute inset-0 rounded-3xl blur-2xl opacity-15"
          style={{ background: '#7c3aed' }}
        />
        <div
          className="relative p-7 rounded-3xl backdrop-blur-sm"
          style={{
            background: 'rgba(15, 23, 42, 0.7)',
            border: '1px solid rgba(148, 163, 184, 0.1)',
          }}
        >
          <div className="flex items-center gap-4">
            <MessageSquare className="w-10 h-10 text-slate-700" />
            <Calendar className="w-10 h-10 text-slate-700" />
          </div>
        </div>
      </div>
      <h3 className="text-xl font-semibold text-slate-300 mb-2">No messages scheduled</h3>
      <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
        Schedule your first WhatsApp message using the button below. It&apos;ll appear here once
        scheduled.
      </p>
    </motion.div>
  );
}
