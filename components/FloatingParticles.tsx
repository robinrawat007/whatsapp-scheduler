'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const PARTICLE_COUNT = 18;

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  color: string;
}

function generateParticles(): Particle[] {
  return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3.5 + 1.5,
    duration: Math.random() * 15 + 20,
    delay: Math.random() * 8,
    opacity: Math.random() * 0.25 + 0.05,
    color:
      i % 3 === 0
        ? 'rgba(37, 211, 102, VAR)'     // WhatsApp green
        : i % 3 === 1
        ? 'rgba(18, 140, 126, VAR)'     // WhatsApp teal
        : 'rgba(134, 239, 172, VAR)',    // Light green
  }));
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mounted, setMounted] = useState(false);

  // Only generate random values on the client to avoid hydration mismatch
  useEffect(() => {
    setParticles(generateParticles());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">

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
            boxShadow: `0 0 ${p.size * 5}px ${p.color.replace('VAR', String(p.opacity * 0.6))}`,
          }}
          animate={{
            y: [0, -60, -20, -90, 0],
            x: [0, 25, -15, 30, 0],
            opacity: [p.opacity, p.opacity * 2, p.opacity * 0.7, p.opacity * 1.5, p.opacity],
            scale: [1, 1.3, 0.8, 1.1, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Aurora band - top */}
      <motion.div
        className="absolute w-full h-[350px] top-0"
        style={{
          background: 'linear-gradient(180deg, rgba(37, 211, 102, 0.04) 0%, transparent 100%)',
          filter: 'blur(80px)',
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
          y: [0, 15, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Aurora band - bottom */}
      <motion.div
        className="absolute w-full h-[250px] bottom-0"
        style={{
          background: 'linear-gradient(0deg, rgba(18, 140, 126, 0.04) 0%, transparent 100%)',
          filter: 'blur(60px)',
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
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
          x: [0, 60, -30, 50, 0],
          y: [0, -50, 20, -60, 0],
          scale: [1, 1.1, 0.95, 1.08, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full"
        style={{
          right: '5%',
          bottom: '15%',
          background: 'radial-gradient(circle, rgba(18, 140, 126, 0.04) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
        animate={{
          x: [0, -50, 30, -25, 0],
          y: [0, 40, -25, 50, 0],
          scale: [1, 0.92, 1.08, 0.96, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full"
        style={{
          right: '30%',
          top: '5%',
          background: 'radial-gradient(circle, rgba(134, 239, 172, 0.03) 0%, transparent 70%)',
          filter: 'blur(45px)',
        }}
        animate={{
          x: [0, 40, -20, 50, 0],
          y: [0, 30, -40, 15, 0],
        }}
        transition={{ duration: 35, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
      />

      {/* Shooting star streak */}
      <motion.div
        className="absolute h-px w-28"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(37, 211, 102, 0.5), transparent)',
          top: '18%',
          left: '-10%',
          filter: 'blur(1px)',
        }}
        animate={{
          x: ['0vw', '120vw'],
          y: [0, 60],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 10,
          ease: 'easeIn',
        }}
      />
    </div>
  );
}
