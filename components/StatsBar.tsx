'use client';

import { motion } from 'framer-motion';
import { Send, CheckCircle, XCircle, Clock, TrendingUp } from 'lucide-react';
import { CountUp } from './CountUp';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StatsBarProps {
  total: number;
  sent: number;
  failed: number;
  pending: number;
}

const statItems = [
  {
    key: 'total' as const,
    label: 'Total Scheduled',
    icon: Send,
    accent: '#25D366',
    accentRgb: '37, 211, 102',
    gradient: 'linear-gradient(135deg, rgba(37, 211, 102, 0.12), rgba(18, 140, 126, 0.06))',
  },
  {
    key: 'sent' as const,
    label: 'Successfully Sent',
    icon: CheckCircle,
    accent: '#34d399',
    accentRgb: '52, 211, 153',
    gradient: 'linear-gradient(135deg, rgba(52, 211, 153, 0.12), rgba(16, 185, 129, 0.06))',
  },
  {
    key: 'failed' as const,
    label: 'Failed',
    icon: XCircle,
    accent: '#f87171',
    accentRgb: '248, 113, 113',
    gradient: 'linear-gradient(135deg, rgba(248, 113, 113, 0.12), rgba(239, 68, 68, 0.06))',
  },
  {
    key: 'pending' as const,
    label: 'Pending',
    icon: Clock,
    accent: '#fbbf24',
    accentRgb: '251, 191, 36',
    gradient: 'linear-gradient(135deg, rgba(251, 191, 36, 0.12), rgba(245, 158, 11, 0.06))',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: 0.15 * i + 0.3,
      duration: 0.6,
      ease: EASE,
    },
  }),
};

export function StatsBar({ total, sent, failed, pending }: StatsBarProps) {
  const values = { total, sent, failed, pending };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      {statItems.map((item, index) => {
        const Icon = item.icon;
        const value = values[item.key];
        return (
          <motion.div
            key={item.key}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{
              y: -6,
              transition: { duration: 0.3, ease: 'easeOut' },
            }}
            className="glass-card animated-border p-5 cursor-default"
          >
            {/* Corner glow */}
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"
              style={{
                background: `radial-gradient(circle, rgba(${item.accentRgb}, 0.1) 0%, transparent 70%)`,
                filter: 'blur(20px)',
              }}
              animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 }}
            />

            <div className="relative flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-slate-400 text-sm font-medium mb-2 truncate">
                  {item.label}
                </p>
                <div className="flex items-end gap-2">
                  <p className="text-4xl font-extrabold text-white tabular-nums tracking-tight">
                    <CountUp end={value} />
                  </p>
                  {value > 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.2 + index * 0.15, type: 'spring', stiffness: 300 }}
                    >
                      <TrendingUp className="w-4 h-4 mb-1.5" style={{ color: item.accent, opacity: 0.6 }} />
                    </motion.div>
                  )}
                </div>
              </div>
              <motion.div
                className="flex-shrink-0 p-3 rounded-xl"
                style={{
                  background: item.gradient,
                  border: `1px solid rgba(${item.accentRgb}, 0.18)`,
                  boxShadow: `0 0 16px rgba(${item.accentRgb}, 0.06)`,
                }}
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Icon className="w-5 h-5" style={{ color: item.accent }} />
              </motion.div>
            </div>

            {/* Bottom accent line */}
            <motion.div
              className="absolute bottom-0 left-4 right-4 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, rgba(${item.accentRgb}, 0.25), transparent)`,
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8 + index * 0.15, duration: 0.6 }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
