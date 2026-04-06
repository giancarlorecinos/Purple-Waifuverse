import Link from 'next/link'
import { hasWaifuversePass } from '@/lib/cookies'
import { PREMIUM_MEDIA } from '@/lib/mockData'
import MediaGrid from '@/components/media/MediaGrid'

export const metadata = {
  title: 'PURPLE WAIFUVERSE // WAIFUVERSE PASS',
}

const FEATURES = [
  'FULL ACCESS TO PREMIUM ARCHIVE (200+ ENTRIES)',
  'EXCLUSIVE VIDEO & AUDIO CONTENT',
  'HIGH-RESOLUTION DOWNLOADS',
  'EARLY ACCESS TO NEW DROPS',
  'PRIORITY SUPPORT // DIRECT LINE',
]

export default async function PremiumPage() {
  const pass = await hasWaifuversePass()

  if (pass) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8 border-b border-wire pb-6">
          <p className="text-[10px] font-mono text-fuchsia tracking-[0.3em] uppercase mb-1">
            // PASS AUTHENTICATED
          </p>
          <h1 className="font-mono font-black uppercase text-4xl sm:text-5xl text-fuchsia text-glow leading-none">
            PREMIUM ARCHIVE
          </h1>
          <p className="text-[11px] font-mono text-muted mt-2 tracking-wider">
            FULL ACCESS GRANTED // {PREMIUM_MEDIA.length} EXCLUSIVE ENTRIES
          </p>
        </div>
        <MediaGrid items={PREMIUM_MEDIA} hasPass={true} />
      </div>
    )
  }

  // Landing page for non-pass users
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      {/* Hero */}
      <div className="text-center mb-12">
        <p className="text-[10px] font-mono text-muted tracking-[0.4em] uppercase mb-3">
          // EXCLUSIVE ACCESS
        </p>
        <h1 className="font-mono font-black uppercase text-5xl sm:text-7xl leading-none text-fuchsia text-glow mb-4">
          WAIFUVERSE
          <br />
          PASS
        </h1>
        <p className="text-sm font-mono text-pale max-w-lg mx-auto leading-relaxed">
          Unlock the full signal. Unrestricted access to the complete
          premium archive — the deepest layers of the wired.
        </p>
      </div>

      {/* Price card */}
      <div className="border border-fuchsia bg-dim mx-auto max-w-md mb-12">
        <div className="border-b border-fuchsia/30 px-6 py-4">
          <p className="text-[10px] font-mono text-muted uppercase tracking-widest">// MONTHLY SUBSCRIPTION</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-mono font-black text-4xl text-fuchsia text-glow">$9.99</span>
            <span className="text-[11px] font-mono text-muted">/ MONTH</span>
          </div>
        </div>

        <div className="px-6 py-4 space-y-3">
          {FEATURES.map(f => (
            <div key={f} className="flex items-start gap-3">
              <span className="text-fuchsia text-[10px] font-mono shrink-0 mt-0.5">//</span>
              <p className="text-[11px] font-mono text-pale uppercase tracking-wider">{f}</p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-wire">
          <Link
            href="/premium/checkout"
            className="block w-full text-center border border-fuchsia text-fuchsia font-mono font-bold uppercase text-sm tracking-widest py-4 hover:bg-fuchsia hover:text-void hover:shadow-glow transition-all duration-200"
          >
            [ UNLOCK // GET PASS ]
          </Link>
        </div>
      </div>

      {/* Fine print */}
      <p className="text-center text-[9px] font-mono text-muted tracking-wider">
        // DEMO PLATFORM — NO REAL PAYMENT PROCESSED // SIMULATION ONLY
      </p>
    </div>
  )
}
