export default function PremiumLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {/* Premium zone indicator bar */}
      <div className="border-b border-fuchsia/40 bg-dim/50 py-1.5 px-4 flex items-center gap-2">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-fuchsia animate-pulse" />
        <span className="text-[9px] font-mono text-fuchsia uppercase tracking-widest">
          // RESTRICTED ZONE — WAIFUVERSE PASS
        </span>
      </div>
      {children}
    </div>
  )
}
