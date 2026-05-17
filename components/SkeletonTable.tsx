export function SkeletonTable() {
  return (
    <div className="space-y-2 p-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 px-4 py-4 rounded-xl animate-pulse"
          style={{
            background: 'rgba(30, 41, 59, 0.4)',
            animationDelay: `${i * 80}ms`,
          }}
        >
          <div className="h-3.5 w-28 rounded-md bg-slate-800" />
          <div className="h-3.5 flex-1 rounded-md bg-slate-800" />
          <div className="h-3.5 w-32 rounded-md bg-slate-800" />
          <div className="h-6 w-16 rounded-full bg-slate-800" />
          <div className="h-3.5 w-20 rounded-md bg-slate-800" />
        </div>
      ))}
    </div>
  );
}
