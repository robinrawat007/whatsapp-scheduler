import type { MessageStatus } from '@/lib/types';

const config: Record<
  MessageStatus,
  { label: string; dot: string; badge: string; pulse: boolean }
> = {
  pending: {
    label: 'Pending',
    dot: 'bg-amber-400',
    badge: 'bg-amber-400/10 text-amber-400 border-amber-400/25',
    pulse: true,
  },
  sent: {
    label: 'Sent',
    dot: 'bg-emerald-400',
    badge: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/25',
    pulse: false,
  },
  failed: {
    label: 'Failed',
    dot: 'bg-red-400',
    badge: 'bg-red-400/10 text-red-400 border-red-400/25',
    pulse: false,
  },
};

export function StatusBadge({ status }: { status: MessageStatus }) {
  const { label, dot, badge, pulse } = config[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${badge}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot} ${pulse ? 'animate-pulse' : ''}`} />
      {label}
    </span>
  );
}
