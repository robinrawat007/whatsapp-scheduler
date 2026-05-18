'use client';

import { motion } from 'framer-motion';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SkeletonTable() {
  return (
    <div className="space-y-1 p-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08, duration: 0.4, ease: EASE }}
          className="flex items-center gap-4 px-4 py-4 rounded-xl"
          style={{ background: 'rgba(30, 41, 59, 0.25)' }}
        >
          <div className="h-3.5 w-28 rounded-lg skeleton-shimmer" />
          <div className="h-3.5 flex-1 rounded-lg skeleton-shimmer" />
          <div className="h-3.5 w-32 rounded-lg skeleton-shimmer" />
          <div className="h-7 w-18 rounded-full skeleton-shimmer" />
          <div className="h-3.5 w-20 rounded-lg skeleton-shimmer" />
        </motion.div>
      ))}
    </div>
  );
}
