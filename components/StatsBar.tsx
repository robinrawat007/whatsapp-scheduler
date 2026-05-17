'use client';

import { motion } from 'framer-motion';
import { Send, CheckCircle, XCircle, Clock } from 'lucide-react';
import { CountUp } from './CountUp';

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
    iconClass: 'text-violet-400',
    bgClass: 'rgba(124, 58, 237, 0.12)',
    borderClass: 'rgba(124, 58, 237, 0.25)',
    glowColor: 'rgba(124, 58, 237, 0.08)',
  },
  {
    key: 'sent' as const,
    label: 'Sent',
    icon: CheckCircle,
    iconClass: 'text-emerald-400',
    bgClass: 'rgba(52, 211, 153, 0.12)',
    borderClass: 'rgba(52, 211, 153, 0.25)',
    glowColor: 'rgba(52, 211, 153, 0.08)',
  },
  {
    key: 'failed' as const,
    label: 'Failed',
    icon: XCircle,
    iconClass: 'text-red-400',
    bgClass: 'rgba(248, 113, 113, 0.12)',
    borderClass: 'rgba(248, 113, 113, 0.25)',
    glowColor: 'rgba(248, 113, 113, 0.08)',
  },
  {
    key: 'pending' as const,
    label: 'Pending',
    icon: Clock,
    iconClass: 'text-amber-400',
    bgClass: 'rgba(251, 191, 36, 0.12)',
    borderClass: 'rgba(251, 191, 36, 0.25)',
    glowColor: 'rgba(251, 191, 36, 0.08)',
  },
];

export function StatsBar({ total, sent, failed, pending }: StatsBarProps) {
  const values = { total, sent, failed, pending };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.key}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.15 * index + 0.2,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="relative rounded-2xl p-5 overflow-hidden"
            style={{
              background: 'rgba(15, 23, 42, 0.65)',
              border: '1px solid rgba(148, 163, 184, 0.09)',
              backdropFilter: 'blur(12px)',
            }}
          >
            {/* Corner glow */}
            <div
              className="absolute top-0 right-0 w-28 h-28 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none"
              style={{ background: item.glowColor }}
            />

            <div className="relative flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-slate-400 text-sm font-medium mb-1.5 truncate">
                  {item.label}
                </p>
                <p className="text-4xl font-bold text-white tabular-nums">
                  <CountUp end={values[item.key]} />
                </p>
              </div>
              <div
                className="flex-shrink-0 p-2.5 rounded-xl"
                style={{
                  background: item.bgClass,
                  border: `1px solid ${item.borderClass}`,
                }}
              >
                <Icon className={`w-5 h-5 ${item.iconClass}`} />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
