'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { format, formatDistanceToNow } from 'date-fns';
import { RefreshCw, Zap } from 'lucide-react';
import type { ScheduledMessage } from '@/lib/types';
import { StatusBadge } from './StatusBadge';
import { EmptyState } from './EmptyState';
import { SkeletonTable } from './SkeletonTable';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MessagesTableProps {
  messages: ScheduledMessage[];
  loading: boolean;
  refreshing: boolean;
}


function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, '');
  if (digits.length >= 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return phone;
}

function truncate(str: string, max: number) {
  return str.length > max ? str.slice(0, max) + '…' : str;
}

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.4,
      ease: EASE,
    },
  }),
  exit: { opacity: 0, x: 20, transition: { duration: 0.2 } },
};

export function MessagesTable({ messages, loading, refreshing }: MessagesTableProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6, ease: EASE }}
      className="glass-card overflow-hidden"
    >
      {/* Table top bar */}
      <div
        className="flex items-center justify-between px-6 py-5"
        style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.08)' }}
      >
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold text-white">Scheduled Messages</h2>
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              <Zap className="w-4 h-4 text-emerald-400/50" />
            </motion.div>
          </div>
          <p className="text-slate-500 text-sm mt-1">
            {messages.length} message{messages.length !== 1 ? 's' : ''} total
          </p>
        </div>
        <div className="flex items-center gap-3">
          <AnimatePresence>
            {refreshing && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium"
              >
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Syncing</span>
              </motion.div>
            )}
          </AnimatePresence>
          <span
            className="text-xs px-3 py-1.5 rounded-full text-slate-400 font-medium"
            style={{
              background: 'rgba(37, 211, 102, 0.06)',
              border: '1px solid rgba(37, 211, 102, 0.12)',
            }}
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400/80 mr-1.5 animate-pulse" />
            Live · 30s
          </span>
        </div>
      </div>

      {/* Column headers (desktop) */}
      {!loading && messages.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="hidden md:grid px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-widest"
          style={{
            gridTemplateColumns: '1.4fr 3fr 1.8fr 1fr 1.6fr',
            gap: '1rem',
            borderBottom: '1px solid rgba(148, 163, 184, 0.06)',
            background: 'rgba(37, 211, 102, 0.015)',
          }}
        >
          <span>Phone</span>
          <span>Message</span>
          <span>Scheduled</span>
          <span>Status</span>
          <span>Sent At</span>
        </motion.div>
      )}

      {/* Rows */}
      {loading ? (
        <SkeletonTable />
      ) : messages.length === 0 ? (
        <EmptyState />
      ) : (
        <div>
          <AnimatePresence mode="popLayout" initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={msg.id}
                custom={i}
                variants={rowVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid grid-cols-1 px-6 py-4 transition-all duration-200 group relative"
                style={{
                  gridTemplateColumns: 'repeat(1, 1fr)',
                  borderTop: i === 0 ? 'none' : '1px solid rgba(148, 163, 184, 0.05)',
                }}
                whileHover={{
                  backgroundColor: 'rgba(37, 211, 102, 0.02)',
                  transition: { duration: 0.2 },
                }}
              >
                {/* Hover accent line */}
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to bottom, #25D366, #128C7E)' }}
                />

                {/* Mobile: stacked layout */}
                <div className="md:hidden space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-slate-200">
                      {formatPhone(msg.phone)}
                    </span>
                    <StatusBadge status={msg.status} />
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{truncate(msg.message, 80)}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{format(new Date(msg.scheduled_at), 'MMM d, yyyy · h:mm a')}</span>
                    {msg.sent_at ? (
                      <span className="text-emerald-400/70">
                        Sent {formatDistanceToNow(new Date(msg.sent_at), { addSuffix: true })}
                      </span>
                    ) : (
                      <span>—</span>
                    )}
                  </div>
                </div>

                {/* Desktop: grid layout */}
                <div
                  className="hidden md:grid items-center gap-4"
                  style={{ gridTemplateColumns: '1.4fr 3fr 1.8fr 1fr 1.6fr' }}
                >
                  <span className="font-mono text-sm text-slate-300 group-hover:text-white transition-colors duration-200 truncate">
                    {formatPhone(msg.phone)}
                  </span>

                  <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-200 truncate">
                    {truncate(msg.message, 65)}
                  </p>

                  <div>
                    <p className="text-sm text-slate-300 font-medium">
                      {format(new Date(msg.scheduled_at), 'MMM d, yyyy')}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {format(new Date(msg.scheduled_at), 'h:mm a')}
                    </p>
                  </div>

                  <StatusBadge status={msg.status} />

                  <div>
                    {msg.sent_at ? (
                      <div>
                        <p className="text-sm text-slate-400">
                          {formatDistanceToNow(new Date(msg.sent_at), { addSuffix: true })}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {format(new Date(msg.sent_at), 'h:mm a')}
                        </p>
                      </div>
                    ) : (
                      <span className="text-slate-600 text-sm">—</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.section>
  );
}
