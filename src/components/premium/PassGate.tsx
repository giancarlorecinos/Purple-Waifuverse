import Link from 'next/link'

interface PassGateProps {
  compact?: boolean
}

export default function PassGate({ compact = false }: PassGateProps) {
  if (compact) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-void/90 backdrop-blur-sm z-10 border border-fuchsia/20">
        <p className="text-[9px] font-mono text-fuchsia uppercase tracking-widest mb-3 text-glow">
          // PASS REQUIRED
        </p>
        <Link
          href="/premium"
          className="border border-fuchsia text-fuchsia font-mono text-[10px] uppercase tracking-widest px-4 py-2 hover:bg-fuchsia hover:text-void transition-all"
        >
          GET PASS
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center border border-fuchsia/20 bg-dim">
      <p className="text-[10px] font-mono text-muted uppercase tracking-widest mb-2">
        // RESTRICTED ZONE
      </p>
      <h2 className="font-mono font-black uppercase text-3xl text-fuchsia text-glow mb-4">
        WAIFUVERSE PASS REQUIRED
      </h2>
      <p className="text-sm font-mono text-pale max-w-sm mb-8 leading-relaxed">
        This content is exclusive to Waifuverse Pass holders.
        Unlock the full archive — unrestricted access to all premium content.
      </p>
      <Link
        href="/premium"
        className="border border-fuchsia text-fuchsia font-mono font-bold uppercase tracking-widest py-3 px-8 hover:bg-fuchsia hover:text-void hover:shadow-glow transition-all duration-200"
      >
        [ UNLOCK // GET PASS ]
      </Link>
    </div>
  )
}
