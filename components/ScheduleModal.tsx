'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, ChevronDown, Loader2, CalendarDays, Clock, Sparkles, MessageCircle, Phone } from 'lucide-react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ScheduleModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const COUNTRY_CODES = [
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+1', flag: '🇺🇸', name: 'US' },
  { code: '+44', flag: '🇬🇧', name: 'UK' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore' },
];

const MAX_CHARS = 1000;
const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];

function initState() {
  return {
    countryCode: '+91',
    phone: '',
    message: '',
    selectedDate: undefined as Date | undefined,
    hour: '09',
    minute: '00',
  };
}

const panelVariants = {
  hidden: { x: '100%', opacity: 0.5 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring' as const, damping: 30, stiffness: 300, mass: 0.8 },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.3, ease: EASE },
  },
};

const formFieldVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.15 + i * 0.08,
      duration: 0.5,
      ease: EASE,
    },
  }),
};

export function ScheduleModal({ open, onClose, onSuccess }: ScheduleModalProps) {
  const [form, setForm] = useState(initState);
  const [showCodeDropdown, setShowCodeDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  const triggerShake = useCallback(() => {
    setShake(true);
    setTimeout(() => setShake(false), 600);
  }, []);

  const reset = useCallback(() => {
    setForm(initState());
    setShowCodeDropdown(false);
    setLoading(false);
    setShake(false);
  }, []);

  const handleClose = useCallback(() => {
    reset();
    onClose();
  }, [reset, onClose]);

  const handleSubmit = async () => {
    const { countryCode, phone, message, selectedDate, hour, minute } = form;

    if (!phone.trim() || !message.trim() || !selectedDate) {
      toast.error('Please fill in all fields', {
        description: !selectedDate ? 'Pick a date from the calendar.' : undefined,
      });
      triggerShake();
      return;
    }

    const fullPhone = `${countryCode}${phone.replace(/\s|-/g, '')}`;
    const scheduledDate = new Date(selectedDate);
    scheduledDate.setHours(parseInt(hour, 10), parseInt(minute, 10), 0, 0);

    if (scheduledDate <= new Date()) {
      toast.error('Scheduled time must be in the future');
      triggerShake();
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: fullPhone,
          message: message.trim(),
          scheduled_at: scheduledDate.toISOString(),
        }),
      });

      if (!res.ok) throw new Error(`Server responded with ${res.status}`);

      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#25D366', '#7c3aed', '#a855f7', '#f0abfc', '#c4b5fd', '#ffffff', '#e879f9'],
        scalar: 1.2,
        gravity: 0.8,
      });

      toast.success('Message scheduled! ✨', {
        description: `Sending to ${fullPhone} on ${format(scheduledDate, 'MMM d, yyyy')} at ${format(scheduledDate, 'h:mm a')}`,
      });

      reset();
      onSuccess();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong';
      toast.error('Failed to schedule message', { description: message });
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  const charPercent = (form.message.length / MAX_CHARS) * 100;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="fixed inset-0 z-50"
            style={{
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(8px)',
            }}
          />

          {/* Slide panel */}
          <motion.aside
            key="panel"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed right-0 top-0 bottom-0 z-50 flex flex-col w-full sm:w-[500px]"
            style={{
              background: 'rgba(6, 10, 22, 0.97)',
              borderLeft: '1px solid rgba(37, 211, 102, 0.1)',
              backdropFilter: 'blur(30px) saturate(1.3)',
              boxShadow: '-20px 0 60px rgba(0, 0, 0, 0.5)',
            }}
          >
            {/* Decorative top gradient line */}
            <div
              className="h-[2px] w-full flex-shrink-0"
              style={{
                background: 'linear-gradient(90deg, transparent, #25D366, #7c3aed, #a855f7, transparent)',
              }}
            />

            {/* Ambient panel glow */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] pointer-events-none" style={{
              background: 'radial-gradient(circle, rgba(37, 211, 102, 0.04) 0%, transparent 70%)',
              filter: 'blur(40px)',
            }} />

            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-5 flex-shrink-0"
              style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.08)' }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
              >
                <div className="flex items-center gap-2.5">
                  <h2 className="text-xl font-bold text-white">Schedule Message</h2>
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Sparkles className="w-4 h-4 text-emerald-400/60" />
                  </motion.div>
                </div>
                <p className="text-slate-500 text-sm mt-1">
                  Send a WhatsApp message at a specific time
                </p>
              </motion.div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleClose}
                className="p-2.5 rounded-xl text-slate-400 hover:text-white transition-all duration-200"
                style={{
                  background: 'rgba(148, 163, 184, 0.06)',
                  border: '1px solid rgba(148, 163, 184, 0.1)',
                }}
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Scrollable form body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {/* Phone */}
              <motion.div
                custom={0}
                variants={formFieldVariants}
                initial="hidden"
                animate="visible"
                className="space-y-2.5"
              >
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                  <Phone className="w-3.5 h-3.5 text-emerald-400/60" />
                  Phone Number
                </label>
                <div className="flex gap-2">
                  {/* Country code dropdown */}
                  <div className="relative flex-shrink-0">
                    <motion.button
                      type="button"
                      onClick={() => setShowCodeDropdown((v) => !v)}
                      whileHover={{ borderColor: 'rgba(37, 211, 102, 0.4)' }}
                      className="flex items-center gap-1.5 px-3.5 py-3 rounded-xl text-slate-200 text-sm font-semibold transition-all duration-200"
                      style={{
                        background: 'rgba(15, 23, 42, 0.7)',
                        border: '1px solid rgba(148, 163, 184, 0.12)',
                      }}
                    >
                      {form.countryCode}
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-300 ${showCodeDropdown ? 'rotate-180' : ''}`}
                      />
                    </motion.button>
                    <AnimatePresence>
                      {showCodeDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: EASE }}
                          className="absolute top-full mt-2 left-0 z-10 rounded-xl overflow-hidden min-w-[200px]"
                          style={{
                            background: 'rgba(10, 15, 30, 0.98)',
                            border: '1px solid rgba(37, 211, 102, 0.12)',
                            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
                            backdropFilter: 'blur(20px)',
                          }}
                        >
                          {COUNTRY_CODES.map((c, i) => (
                            <motion.button
                              key={c.code}
                              type="button"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.03 }}
                              onClick={() => {
                                setForm((f) => ({ ...f, countryCode: c.code }));
                                setShowCodeDropdown(false);
                              }}
                              className="flex items-center gap-2.5 w-full px-4 py-3 text-sm text-slate-300 hover:text-white text-left transition-all duration-200"
                              style={{
                                background:
                                  form.countryCode === c.code
                                    ? 'rgba(37, 211, 102, 0.12)'
                                    : undefined,
                              }}
                              onMouseEnter={(e) =>
                                ((e.currentTarget as HTMLElement).style.background =
                                  'rgba(37, 211, 102, 0.08)')
                              }
                              onMouseLeave={(e) =>
                                ((e.currentTarget as HTMLElement).style.background =
                                  form.countryCode === c.code
                                    ? 'rgba(37, 211, 102, 0.12)'
                                    : 'transparent')
                              }
                            >
                              <span className="text-lg">{c.flag}</span>
                              <span className="font-semibold">{c.code}</span>
                              <span className="text-slate-500 text-xs">{c.name}</span>
                            </motion.button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Phone number input */}
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        phone: e.target.value.replace(/[^\d\s-]/g, ''),
                      }))
                    }
                    placeholder="98765 43210"
                    className="w-full px-4 py-3 rounded-xl text-slate-200 text-sm placeholder-slate-600 focus:outline-none transition-all duration-300 flex-1"
                    style={{
                      background: 'rgba(15, 23, 42, 0.7)',
                      border: '1px solid rgba(148, 163, 184, 0.12)',
                    }}
                    onFocus={(e) => {
                      (e.target as HTMLElement).style.border = '1px solid rgba(37, 211, 102, 0.5)';
                      (e.target as HTMLElement).style.boxShadow = '0 0 0 4px rgba(37, 211, 102, 0.06), 0 0 20px rgba(37, 211, 102, 0.04)';
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLElement).style.border = '1px solid rgba(148, 163, 184, 0.12)';
                      (e.target as HTMLElement).style.boxShadow = 'none';
                    }}
                  />
                </div>
              </motion.div>

              {/* Message */}
              <motion.div
                custom={1}
                variants={formFieldVariants}
                initial="hidden"
                animate="visible"
                className="space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400/60" />
                    Message
                  </label>
                  <div className="flex items-center gap-2">
                    {/* Character progress bar */}
                    <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(148, 163, 184, 0.1)' }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: charPercent > 90 ? '#f59e0b' : charPercent > 75 ? '#a855f7' : '#25D366',
                        }}
                        animate={{ width: `${charPercent}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    <span
                      className={`text-xs font-mono tabular-nums ${
                        form.message.length > MAX_CHARS * 0.9 ? 'text-amber-400' : 'text-slate-600'
                      }`}
                    >
                      {form.message.length}/{MAX_CHARS}
                    </span>
                  </div>
                </div>
                <textarea
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value.slice(0, MAX_CHARS) }))
                  }
                  placeholder="Type your WhatsApp message here…"
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl text-slate-200 text-sm placeholder-slate-600 focus:outline-none transition-all duration-300 resize-none leading-relaxed"
                  style={{
                    background: 'rgba(15, 23, 42, 0.7)',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                  }}
                  onFocus={(e) => {
                    (e.target as HTMLElement).style.border = '1px solid rgba(37, 211, 102, 0.5)';
                    (e.target as HTMLElement).style.boxShadow = '0 0 0 4px rgba(37, 211, 102, 0.06), 0 0 20px rgba(37, 211, 102, 0.04)';
                  }}
                  onBlur={(e) => {
                    (e.target as HTMLElement).style.border = '1px solid rgba(148, 163, 184, 0.12)';
                    (e.target as HTMLElement).style.boxShadow = 'none';
                  }}
                />
              </motion.div>

              {/* Date Picker */}
              <motion.div
                custom={2}
                variants={formFieldVariants}
                initial="hidden"
                animate="visible"
                className="space-y-2.5"
              >
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                  <CalendarDays className="w-3.5 h-3.5 text-emerald-400/60" />
                  Schedule Date
                </label>
                <div
                  className="rounded-xl overflow-hidden"
                  style={{
                    background: 'rgba(10, 15, 30, 0.8)',
                    border: '1px solid rgba(37, 211, 102, 0.08)',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
                  }}
                >
                  <DayPicker
                    mode="single"
                    selected={form.selectedDate}
                    onSelect={(d) => setForm((f) => ({ ...f, selectedDate: d }))}
                    disabled={{ before: new Date() }}
                    showOutsideDays={false}
                  />
                </div>
                <AnimatePresence>
                  {!form.selectedDate && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-slate-600 flex items-center gap-1"
                    >
                      <span className="w-1 h-1 rounded-full bg-emerald-400/40" />
                      Click a date on the calendar
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Time Picker */}
              <motion.div
                custom={3}
                variants={formFieldVariants}
                initial="hidden"
                animate="visible"
                className="space-y-2.5"
              >
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-emerald-400/60" />
                  Schedule Time
                </label>
                <div className="flex items-center gap-3">
                  <div className="relative flex-1">
                    <select
                      value={form.hour}
                      onChange={(e) => setForm((f) => ({ ...f, hour: e.target.value }))}
                      className="w-full pl-4 pr-8 py-3 rounded-xl text-slate-200 text-sm appearance-none cursor-pointer focus:outline-none transition-all duration-300"
                      style={{
                        background: 'rgba(15, 23, 42, 0.7)',
                        border: '1px solid rgba(148, 163, 184, 0.12)',
                      }}
                    >
                      {HOURS.map((h) => (
                        <option key={h} value={h} style={{ background: '#0a0f1e' }}>
                          {h}:00
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  </div>

                  <motion.span
                    className="text-emerald-400 text-lg font-bold flex-shrink-0"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    :
                  </motion.span>

                  <div className="relative flex-1">
                    <select
                      value={form.minute}
                      onChange={(e) => setForm((f) => ({ ...f, minute: e.target.value }))}
                      className="w-full pl-4 pr-8 py-3 rounded-xl text-slate-200 text-sm appearance-none cursor-pointer focus:outline-none transition-all duration-300"
                      style={{
                        background: 'rgba(15, 23, 42, 0.7)',
                        border: '1px solid rgba(148, 163, 184, 0.12)',
                      }}
                    >
                      {MINUTES.map((m) => (
                        <option key={m} value={m} style={{ background: '#0a0f1e' }}>
                          :{m}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  </div>
                </div>

                {/* Summary pill */}
                <AnimatePresence>
                  {form.selectedDate && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="flex items-center gap-2.5 text-xs px-4 py-3 rounded-xl"
                      style={{
                        background: 'linear-gradient(135deg, rgba(37, 211, 102, 0.08), rgba(124, 58, 237, 0.06))',
                        border: '1px solid rgba(37, 211, 102, 0.15)',
                        color: '#86efac',
                        boxShadow: '0 0 20px rgba(37, 211, 102, 0.04)',
                      }}
                    >
                      <CalendarDays className="w-4 h-4 flex-shrink-0 text-emerald-400" />
                      <span>
                        Sends on{' '}
                        <strong className="text-emerald-300">{format(form.selectedDate, 'EEEE, MMMM d, yyyy')}</strong> at{' '}
                        <strong className="text-emerald-300">
                          {form.hour}:{form.minute}
                        </strong>
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Footer with submit */}
            <div
              className="px-6 py-5 flex-shrink-0"
              style={{ borderTop: '1px solid rgba(148, 163, 184, 0.08)' }}
            >
              <motion.button
                animate={shake ? { x: [0, -12, 12, -12, 12, -6, 6, 0] } : { x: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={loading ? {} : { scale: 1.02, boxShadow: '0 8px 30px rgba(37, 211, 102, 0.3)' }}
                whileTap={loading ? {} : { scale: 0.98 }}
                onClick={handleSubmit}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 font-bold py-4 rounded-xl transition-all duration-300 cursor-pointer"
                style={{
                  background: loading
                    ? 'rgba(37, 211, 102, 0.4)'
                    : 'linear-gradient(135deg, #25D366, #128C7E)',
                  color: '#ffffff',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  boxShadow: loading ? 'none' : '0 4px 24px rgba(37, 211, 102, 0.25)',
                }}
                onMouseEnter={(e) => {
                  if (!loading)
                    (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg, #22c55e, #25D366)';
                }}
                onMouseLeave={(e) => {
                  if (!loading)
                    (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg, #25D366, #128C7E)';
                }}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Scheduling…</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Schedule Message</span>
                    <Sparkles className="w-4 h-4 opacity-60" />
                  </>
                )}
              </motion.button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
