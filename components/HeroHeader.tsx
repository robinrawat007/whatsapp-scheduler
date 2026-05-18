'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Sparkles, Zap } from 'lucide-react';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const letterVariants = {
  hidden: { opacity: 0, y: 30, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: 0.3 + i * 0.035,
      duration: 0.6,
      ease: EASE,
    },
  }),
};

export function HeroHeader() {
  const title = 'WhatsApp Scheduler';

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="text-center pt-14 pb-10 relative"
    >
      {/* Ambient glow behind logo */}
      <motion.div
        className="absolute left-1/2 top-8 -translate-x-1/2 w-[500px] h-[250px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(37, 211, 102, 0.1) 0%, rgba(124, 58, 237, 0.06) 40%, transparent 70%)',
          filter: 'blur(50px)',
        }}
        animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.7, ease: EASE }}
        className="flex items-center justify-center gap-5 mb-5 relative"
      >
        {/* Logo icon */}
        <div className="relative">
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{ background: '#25D366', filter: 'blur(22px)' }}
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="relative p-4 rounded-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(37, 211, 102, 0.2), rgba(124, 58, 237, 0.15))',
              border: '1px solid rgba(37, 211, 102, 0.35)',
              boxShadow: '0 0 30px rgba(37, 211, 102, 0.12), inset 0 0 20px rgba(37, 211, 102, 0.05)',
            }}
            whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
          >
            <MessageSquare className="w-10 h-10 text-emerald-300" />
          </motion.div>

          {/* Orbiting dot */}
          <motion.div
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: '#25D366',
              boxShadow: '0 0 8px #25D366',
              top: '50%',
              left: '50%',
            }}
            animate={{
              x: [0, 28, 0, -28, 0],
              y: [-28, 0, 28, 0, -28],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        {/* Animated letter-by-letter title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight" style={{ perspective: '800px' }}>
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              initial="hidden"
              animate="visible"
              className="gradient-text inline-block"
              style={{ display: char === ' ' ? 'inline' : undefined }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6, ease: EASE }}
        className="flex items-center justify-center gap-2"
      >
        <Sparkles className="w-4 h-4 text-emerald-400/50" />
        <p className="text-slate-400 text-lg font-medium tracking-wide">
          Schedule & automate your WhatsApp messages
        </p>
        <Zap className="w-4 h-4 text-violet-400/50" />
      </motion.div>

      {/* Decorative separator */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
        className="mt-8 mx-auto h-px max-w-sm"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(37, 211, 102, 0.3), rgba(124, 58, 237, 0.4), rgba(168, 85, 247, 0.3), transparent)',
        }}
      />
    </motion.header>
  );
}
