'use client';

import { motion } from 'framer-motion';
import type { MessageStatus } from '@/lib/types';

const config: Record<
  MessageStatus,
  { label: string; color: string; rgb: string; pulse: boolean }
> = {
  pending: {
    label: 'Pending',
    color: '#fbbf24',
    rgb: '251, 191, 36',
    pulse: true,
  },
  sent: {
    label: 'Sent',
    color: '#34d399',
    rgb: '52, 211, 153',
    pulse: false,
  },
  failed: {
    label: 'Failed',
    color: '#f87171',
    rgb: '248, 113, 113',
    pulse: false,
  },
};

export function StatusBadge({ status }: { status: MessageStatus }) {
  const { label, color, rgb, pulse } = config[status];
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
      style={{
        background: `rgba(${rgb}, 0.08)`,
        color: color,
        border: `1px solid rgba(${rgb}, 0.2)`,
        boxShadow: `0 0 12px rgba(${rgb}, 0.06)`,
      }}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${pulse ? 'status-dot-pulse' : ''}`}
        style={{
          background: color,
          boxShadow: `0 0 6px ${color}`,
        }}
      />
      {label}
    </motion.span>
  );
}
