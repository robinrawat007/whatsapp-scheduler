'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, ChevronDown, Loader2, CalendarDays, Clock } from 'lucide-react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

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
        particleCount: 130,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#7c3aed', '#a855f7', '#f0abfc', '#c4b5fd', '#ffffff'],
        scalar: 1.1,
      });

      toast.success('Message scheduled!', {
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

  const inputBase =
    'w-full px-4 py-2.5 rounded-xl text-slate-200 text-sm placeholder-slate-600 focus:outline-none transition-all';
  const inputStyle = {
    background: 'rgba(15, 23, 42, 0.7)',
    border: '1px solid rgba(148, 163, 184, 0.15)',
  };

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
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 z-50"
            style={{ background: 'rgba(0, 0, 0, 0.65)', backdropFilter: 'blur(4px)' }}
          />

          {/* Slide panel */}
          <motion.aside
            key="panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320, mass: 0.9 }}
            className="fixed right-0 top-0 bottom-0 z-50 flex flex-col w-full sm:w-[480px]"
            style={{
              background: 'rgba(6, 10, 22, 0.98)',
              borderLeft: '1px solid rgba(148, 163, 184, 0.1)',
              backdropFilter: 'blur(24px)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-5 flex-shrink-0"
              style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.09)' }}
            >
              <div>
                <h2 className="text-xl font-bold text-white">Schedule Message</h2>
                <p className="text-slate-500 text-sm mt-0.5">
                  Send a WhatsApp message at a specific time
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleClose}
                className="p-2 rounded-xl text-slate-400 hover:text-white transition-colors"
                style={{ background: 'rgba(148, 163, 184, 0.07)' }}
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Scrollable form body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {/* Phone */}
              <div className="space-y-2">
                <label className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                  <Send className="w-3.5 h-3.5 text-slate-500" />
                  Phone Number
                </label>
                <div className="flex gap-2">
                  {/* Country code dropdown */}
                  <div className="relative flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowCodeDropdown((v) => !v)}
                      className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-slate-200 text-sm font-medium transition-all hover:border-violet-500/50 focus:outline-none"
                      style={inputStyle}
                    >
                      {form.countryCode}
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${showCodeDropdown ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence>
                      {showCodeDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.97 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full mt-1 left-0 z-10 rounded-xl overflow-hidden shadow-2xl min-w-[180px]"
                          style={{
                            background: '#0a0f1e',
                            border: '1px solid rgba(148, 163, 184, 0.12)',
                          }}
                        >
                          {COUNTRY_CODES.map((c) => (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => {
                                setForm((f) => ({ ...f, countryCode: c.code }));
                                setShowCodeDropdown(false);
                              }}
                              className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-slate-300 hover:text-white text-left transition-colors"
                              style={{
                                background:
                                  form.countryCode === c.code
                                    ? 'rgba(124, 58, 237, 0.18)'
                                    : undefined,
                              }}
                              onMouseEnter={(e) =>
                              ((e.currentTarget as HTMLElement).style.background =
                                'rgba(124, 58, 237, 0.12)')
                              }
                              onMouseLeave={(e) =>
                              ((e.currentTarget as HTMLElement).style.background =
                                form.countryCode === c.code
                                  ? 'rgba(124, 58, 237, 0.18)'
                                  : 'transparent')
                              }
                            >
                              <span className="text-base">{c.flag}</span>
                              <span className="font-medium">{c.code}</span>
                              <span className="text-slate-500 text-xs">{c.name}</span>
                            </button>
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
                    className={`${inputBase} flex-1`}
                    style={inputStyle}
                    onFocus={(e) => {
                      (e.target as HTMLElement).style.border = '1px solid rgba(124, 58, 237, 0.6)';
                      (e.target as HTMLElement).style.boxShadow = '0 0 0 3px rgba(124, 58, 237, 0.12)';
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLElement).style.border = '1px solid rgba(148, 163, 184, 0.15)';
                      (e.target as HTMLElement).style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                    <Send className="w-3.5 h-3.5 text-slate-500" />
                    Message
                  </label>
                  <span
                    className={`text-xs font-mono tabular-nums ${form.message.length > MAX_CHARS * 0.9 ? 'text-amber-400' : 'text-slate-600'
                      }`}
                  >
                    {form.message.length}/{MAX_CHARS}
                  </span>
                </div>
                <textarea
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value.slice(0, MAX_CHARS) }))
                  }
                  placeholder="Type your WhatsApp message here…"
                  rows={5}
                  className={`${inputBase} resize-none leading-relaxed`}
                  style={inputStyle}
                  onFocus={(e) => {
                    (e.target as HTMLElement).style.border = '1px solid rgba(124, 58, 237, 0.6)';
                    (e.target as HTMLElement).style.boxShadow = '0 0 0 3px rgba(124, 58, 237, 0.12)';
                  }}
                  onBlur={(e) => {
                    (e.target as HTMLElement).style.border = '1px solid rgba(148, 163, 184, 0.15)';
                    (e.target as HTMLElement).style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Date Picker */}
              <div className="space-y-2">
                <label className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                  <CalendarDays className="w-3.5 h-3.5 text-slate-500" />
                  Schedule Date
                </label>
                <div
                  className="rounded-xl overflow-hidden"
                  style={{
                    background: 'rgba(10, 15, 30, 0.8)',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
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
                {!form.selectedDate && (
                  <p className="text-xs text-slate-600">Click a date on the calendar</p>
                )}
              </div>

              {/* Time Picker */}
              <div className="space-y-2">
                <label className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  Schedule Time
                </label>
                <div className="flex items-center gap-3">
                  <div className="relative flex-1">
                    <select
                      value={form.hour}
                      onChange={(e) => setForm((f) => ({ ...f, hour: e.target.value }))}
                      className="w-full pl-4 pr-8 py-2.5 rounded-xl text-slate-200 text-sm appearance-none cursor-pointer focus:outline-none transition-all"
                      style={inputStyle}
                    >
                      {HOURS.map((h) => (
                        <option key={h} value={h} style={{ background: '#0a0f1e' }}>
                          {h}:00
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  </div>

                  <span className="text-slate-400 text-lg font-bold flex-shrink-0">:</span>

                  <div className="relative flex-1">
                    <select
                      value={form.minute}
                      onChange={(e) => setForm((f) => ({ ...f, minute: e.target.value }))}
                      className="w-full pl-4 pr-8 py-2.5 rounded-xl text-slate-200 text-sm appearance-none cursor-pointer focus:outline-none transition-all"
                      style={inputStyle}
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
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg"
                      style={{
                        background: 'rgba(124, 58, 237, 0.1)',
                        border: '1px solid rgba(124, 58, 237, 0.2)',
                        color: '#a78bfa',
                      }}
                    >
                      <CalendarDays className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>
                        Sends on{' '}
                        <strong>{format(form.selectedDate, 'EEEE, MMMM d, yyyy')}</strong> at{' '}
                        <strong>
                          {form.hour}:{form.minute}
                        </strong>
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer with submit */}
            <div
              className="px-6 py-5 flex-shrink-0"
              style={{ borderTop: '1px solid rgba(148, 163, 184, 0.09)' }}
            >
              <motion.button
                animate={shake ? { x: [0, -10, 10, -10, 10, -5, 5, 0] } : { x: 0 }}
                transition={{ duration: 0.45 }}
                whileHover={loading ? {} : { scale: 1.02 }}
                whileTap={loading ? {} : { scale: 0.98 }}
                onClick={handleSubmit}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 font-semibold py-3.5 rounded-xl transition-colors"
                style={{
                  background: loading ? 'rgba(124, 58, 237, 0.5)' : '#7c3aed',
                  color: '#ffffff',
                  boxShadow: loading ? 'none' : '0 4px 24px rgba(124, 58, 237, 0.35)',
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
                onMouseEnter={(e) => {
                  if (!loading)
                    (e.currentTarget as HTMLElement).style.background = '#6d28d9';
                }}
                onMouseLeave={(e) => {
                  if (!loading)
                    (e.currentTarget as HTMLElement).style.background = '#7c3aed';
                }}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Scheduling…
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Schedule Message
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
