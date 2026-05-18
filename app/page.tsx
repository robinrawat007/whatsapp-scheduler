'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Plus, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';
import type { ScheduledMessage } from '@/lib/types';
import { HeroHeader } from '@/components/HeroHeader';
import { StatsBar } from '@/components/StatsBar';
import { MessagesTable } from '@/components/MessagesTable';
import { ScheduleModal } from '@/components/ScheduleModal';
import { FloatingParticles } from '@/components/FloatingParticles';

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
    <main className="min-h-screen relative">
      {/* Animated floating particles */}
      <FloatingParticles />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
        <HeroHeader />
        <StatsBar {...stats} />
        <MessagesTable messages={messages} loading={loading} refreshing={refreshing} />
      </div>

      {/* Floating action button — premium */}
      <motion.button
        initial={{ scale: 0, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ delay: 1.0, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{
          scale: 1.06,
          boxShadow: '0 12px 40px rgba(37, 211, 102, 0.45)',
        }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setModalOpen(true)}
        className="fixed bottom-8 right-8 flex items-center gap-2.5 font-bold text-white px-7 py-4 rounded-2xl z-40 glow-button cursor-pointer"
      >
        <motion.div
          animate={{ rotate: [0, 90, 0] }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          whileHover={{ rotate: 90 }}
        >
          <Plus className="w-5 h-5" />
        </motion.div>
        <span>Schedule Message</span>
        <Sparkles className="w-4 h-4 opacity-60" />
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
