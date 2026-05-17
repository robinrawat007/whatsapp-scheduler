'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';
import type { ScheduledMessage } from '@/lib/types';
import { HeroHeader } from '@/components/HeroHeader';
import { StatsBar } from '@/components/StatsBar';
import { MessagesTable } from '@/components/MessagesTable';
import { ScheduleModal } from '@/components/ScheduleModal';

export default function DashboardPage() {
  const [messages, setMessages] = useState<ScheduledMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchMessages = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);

    const { data, error } = await supabase
      .from('scheduled_messages')
      .select(
        'id, phone, message, scheduled_at, status, error_message, retry_count, wa_message_id, sent_at, created_at'
      )
      .order('scheduled_at', { ascending: false })
      .limit(100);

    if (error) {
      toast.error('Failed to fetch messages', { description: error.message });
    } else {
      setMessages((data as ScheduledMessage[]) ?? []);
    }

    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    fetchMessages();
    const id = setInterval(() => fetchMessages(true), 30_000);
    return () => clearInterval(id);
  }, [fetchMessages]);

  const stats = {
    total: messages.length,
    sent: messages.filter((m) => m.status === 'sent').length,
    failed: messages.filter((m) => m.status === 'failed').length,
    pending: messages.filter((m) => m.status === 'pending').length,
  };

  return (
    <main
      className="min-h-screen"
      style={{ fontFamily: 'var(--font-geist-sans), system-ui, sans-serif' }}
    >
      {/* Ambient background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div
          className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ background: 'rgba(124, 58, 237, 0.04)' }}
        />
        <div
          className="absolute bottom-[10%] right-[15%] w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ background: 'rgba(139, 92, 246, 0.04)' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <HeroHeader />
        <StatsBar {...stats} />
        <MessagesTable messages={messages} loading={loading} refreshing={refreshing} />
      </div>

      {/* Floating action button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.85, type: 'spring', stiffness: 280, damping: 22 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setModalOpen(true)}
        className="fixed bottom-8 right-8 flex items-center gap-2.5 font-semibold text-white px-6 py-3.5 rounded-2xl z-40 transition-colors"
        style={{
          background: '#7c3aed',
          boxShadow: '0 8px 32px rgba(124, 58, 237, 0.45)',
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = '#6d28d9')}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = '#7c3aed')}
      >
        <Plus className="w-5 h-5" />
        Schedule Message
      </motion.button>

      <ScheduleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={() => {
          setModalOpen(false);
          fetchMessages(true);
        }}
      />
    </main>
  );
}
