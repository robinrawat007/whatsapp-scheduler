'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

const PARTICLE_COUNT = 22;

export function FloatingParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1.5,
        duration: Math.random() * 15 + 18,
        delay: Math.random() * 8,
        opacity: Math.random() * 0.3 + 0.05,
        color:
          i % 4 === 0
            ? 'rgba(37, 211, 102, VAR)'   // WhatsApp green
            : i % 4 === 1
            ? 'rgba(124, 58, 237, VAR)'     // Violet
            : i % 4 === 2
            ? 'rgba(168, 85, 247, VAR)'     // Purple
            : 'rgba(236, 72, 153, VAR)',     // Pink
      })),
    []
  );

  // Grid lines for cyberpunk effect
  const gridLines = useMemo(
    () => Array.from({ length: 12 }, (_, i) => ({ id: i, pos: (i + 1) * 8.33 })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">

      {/* Animated grid lines */}
      <div className="absolute inset-0 opacity-[0.025]">
        {gridLines.map((line) => (
          <motion.div
            key={`v-${line.id}`}
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: `${line.pos}%`,
              background: 'linear-gradient(to bottom, transparent, rgba(124, 58, 237, 0.5), transparent)',
            }}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{
              duration: 4 + line.id * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: line.id * 0.3,
            }}
          />
        ))}
        {gridLines.map((line) => (
          <motion.div
            key={`h-${line.id}`}
            className="absolute left-0 right-0 h-px"
            style={{
              top: `${line.pos}%`,
              background: 'linear-gradient(to right, transparent, rgba(124, 58, 237, 0.5), transparent)',
            }}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{
              duration: 5 + line.id * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: line.id * 0.2,
            }}
          />
        ))}
      </div>

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color.replace('VAR', String(p.opacity)),
            boxShadow: `0 0 ${p.size * 5}px ${p.color.replace('VAR', String(p.opacity * 0.7))}`,
          }}
          animate={{
            y: [0, -80, -30, -120, 0],
            x: [0, 30, -20, 40, 0],
            opacity: [p.opacity, p.opacity * 2.5, p.opacity * 0.8, p.opacity * 1.8, p.opacity],
            scale: [1, 1.4, 0.7, 1.2, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Aurora bands */}
      <motion.div
        className="absolute w-full h-[400px] top-0"
        style={{
          background: 'linear-gradient(180deg, rgba(37, 211, 102, 0.03) 0%, transparent 100%)',
          filter: 'blur(80px)',
        }}
        animate={{
          opacity: [0.3, 0.7, 0.3],
          scaleX: [1, 1.1, 1],
          y: [0, 20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-full h-[300px] bottom-0"
        style={{
          background: 'linear-gradient(0deg, rgba(124, 58, 237, 0.04) 0%, transparent 100%)',
          filter: 'blur(60px)',
        }}
        animate={{
          opacity: [0.4, 0.7, 0.4],
          scaleX: [1.1, 1, 1.1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* Large ambient orbs */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full"
        style={{
          left: '10%',
          top: '20%',
          background: 'radial-gradient(circle, rgba(37, 211, 102, 0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{
          x: [0, 80, -40, 60, 0],
          y: [0, -60, 30, -80, 0],
          scale: [1, 1.15, 0.95, 1.1, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[450px] h-[450px] rounded-full"
        style={{
          right: '5%',
          bottom: '15%',
          background: 'radial-gradient(circle, rgba(124, 58, 237, 0.05) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
        animate={{
          x: [0, -60, 40, -30, 0],
          y: [0, 50, -30, 60, 0],
          scale: [1, 0.9, 1.1, 0.95, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full"
        style={{
          right: '30%',
          top: '5%',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.04) 0%, transparent 70%)',
          filter: 'blur(45px)',
        }}
        animate={{
          x: [0, 50, -30, 70, 0],
          y: [0, 40, -60, 20, 0],
        }}
        transition={{ duration: 35, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
      />

      {/* Shooting star / streak effect */}
      <motion.div
        className="absolute h-px w-32"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(37, 211, 102, 0.6), transparent)',
          top: '15%',
          left: '-10%',
          filter: 'blur(1px)',
        }}
        animate={{
          x: ['0vw', '120vw'],
          y: [0, 80],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 8,
          ease: 'easeIn',
        }}
      />
      <motion.div
        className="absolute h-px w-24"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(124, 58, 237, 0.5), transparent)',
          top: '45%',
          left: '-5%',
          filter: 'blur(1px)',
        }}
        animate={{
          x: ['0vw', '110vw'],
          y: [0, 50],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          repeatDelay: 12,
          ease: 'easeIn',
          delay: 5,
        }}
      />
    </div>
  );
}
