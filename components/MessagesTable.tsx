'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { format, formatDistanceToNow } from 'date-fns';
import { RefreshCw } from 'lucide-react';
import type { ScheduledMessage } from '@/lib/types';
import { StatusBadge } from './StatusBadge';
import { EmptyState } from './EmptyState';
import { SkeletonTable } from './SkeletonTable';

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

export function MessagesTable({ messages, loading, refreshing }: MessagesTableProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(15, 23, 42, 0.65)',
        border: '1px solid rgba(148, 163, 184, 0.08)',
        backdropFilter: 'blur(16px)',
      }}
    >
      {/* Table top bar */}
      <div
        className="flex items-center justify-between px-6 py-4"
        style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.08)' }}
      >
        <div>
          <h2 className="text-lg font-semibold text-white">Scheduled Messages</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            {messages.length} message{messages.length !== 1 ? 's' : ''} total
          </p>
        </div>
        <div className="flex items-center gap-3">
          <AnimatePresence>
            {refreshing && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center gap-1.5 text-slate-500 text-xs"
              >
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Refreshing</span>
              </motion.div>
            )}
          </AnimatePresence>
          <span
            className="text-xs px-2.5 py-1 rounded-full text-slate-500"
            style={{ background: 'rgba(148, 163, 184, 0.06)', border: '1px solid rgba(148, 163, 184, 0.1)' }}
          >
            Auto-refresh 30s
          </span>
        </div>
      </div>

      {/* Column headers (desktop) */}
      {!loading && messages.length > 0 && (
        <div
          className="hidden md:grid px-6 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider"
          style={{
            gridTemplateColumns: '1.4fr 3fr 1.8fr 1fr 1.6fr',
            gap: '1rem',
            borderBottom: '1px solid rgba(148, 163, 184, 0.06)',
          }}
        >
          <span>Phone</span>
          <span>Message</span>
          <span>Scheduled</span>
          <span>Status</span>
          <span>Sent At</span>
        </div>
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
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: i * 0.045, duration: 0.3, ease: 'easeOut' }}
                className="grid grid-cols-1 px-6 py-4 transition-colors duration-150 group"
                style={{
                  gridTemplateColumns: 'repeat(1, 1fr)',
                  borderTop: i === 0 ? 'none' : '1px solid rgba(148, 163, 184, 0.06)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(148, 163, 184, 0.03)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                }}
              >
                {/* Mobile: stacked layout */}
                <div className="md:hidden space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-medium text-slate-200">
                      {formatPhone(msg.phone)}
                    </span>
                    <StatusBadge status={msg.status} />
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{truncate(msg.message, 80)}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{format(new Date(msg.scheduled_at), 'MMM d, yyyy · h:mm a')}</span>
                    {msg.sent_at ? (
                      <span className="text-emerald-500/70">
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
                  <span className="font-mono text-sm text-slate-200 group-hover:text-white transition-colors truncate">
                    {formatPhone(msg.phone)}
                  </span>

                  <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors truncate">
                    {truncate(msg.message, 65)}
                  </p>

                  <div>
                    <p className="text-sm text-slate-300">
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
