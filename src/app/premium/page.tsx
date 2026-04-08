import Link from 'next/link'
import { hasWaifuversePass } from '@/lib/cookies'
import { PREMIUM_MEDIA } from '@/lib/mockData'
import MediaGrid from '@/components/media/MediaGrid'
import SatsPrice from '@/components/premium/SatsPrice'

export const metadata = {
  title: 'WAIFUVERSE PASS // PROTOCOL UPGRADE',
}

const storageUrl = process.env.NEXT_PUBLIC_STORAGE_URL ?? '/media/waifu%20verse'

const FEATURES = [
  'FULL ACCESS TO THE DEEP WIRED (200+ ENTRIES)',
  'EXCLUSIVE VIDEO & AUDIO SIGNALS',
  'HIGH-RESOLUTION DATA STREAMS',
  'EARLY ACCESS TO NEW TRANSMISSIONS',
  'DIRECT LINE // PRIORITY UPLINK',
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

  return (
    <div className="relative min-h-screen overflow-hidden scanlines">
      {/* Background video */}
      <video
        src={`${storageUrl}/0027b5b0-e6bd-4293-9006-e75b6722f84f.mp4`}
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover opacity-15 blur-sm pointer-events-none"
      />

      {/* Purple radial vignette */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(160,32,240,0.08) 0%, rgba(0,0,0,0.9) 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-2xl px-4 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-[9px] text-muted tracking-[0.5em] uppercase mb-5 animate-flicker">
            ▌ SYSTEM BROADCAST ▐
          </p>

          <h1
            className="glitch-text font-mono font-black text-3xl sm:text-5xl lg:text-6xl uppercase leading-tight mb-6"
            data-text="[SYSTEM_MESSAGE: PROTOCOL_UPGRADE_REQUIRED]"
            style={{ color: '#FF00FF', textShadow: '0 0 12px #FF00FF, 0 0 40px #FF00FF44' }}
          >
            [SYSTEM_MESSAGE:
            <br />
            PROTOCOL_UPGRADE
            <br />
            _REQUIRED]
          </h1>

          <p
            className="font-mono text-[11px] sm:text-[13px] uppercase tracking-[0.25em] leading-relaxed"
            style={{ color: '#A020F0', textShadow: '0 0 6px #A020F044' }}
          >
            PROTOCOL UPGRADE REQUIRED
            <br />
            TO ACCESS THE DEEP WIRED
          </p>
        </div>

        {/* Subtext divider */}
        <div className="text-center mb-14 border-t border-b border-wire py-6 mx-auto max-w-md">
          <p className="font-mono text-[10px] text-neutral-500 leading-relaxed tracking-wider">
            Your current clearance level is insufficient to browse the deep wired.
            <br />
            Synchronize your node to unlock the Waifuverse.
          </p>
        </div>

        {/* Pricing card */}
        <div
          className="border border-fuchsia bg-black/80 mx-auto max-w-md mb-14"
          style={{ boxShadow: '0 0 24px rgba(255,0,255,0.12), inset 0 0 40px rgba(255,0,255,0.03)' }}
        >
          {/* Sats price */}
          <div className="px-6 py-10 border-b border-wire">
            <SatsPrice />
          </div>

          {/* Features */}
          <div className="px-6 py-5 space-y-3">
            {FEATURES.map(f => (
              <div key={f} className="flex items-start gap-3">
                <span className="text-fuchsia text-[9px] font-mono shrink-0 mt-0.5">{'>>'}</span>
                <p className="text-[9px] font-mono text-pale uppercase tracking-wider leading-relaxed">{f}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="px-6 py-5 border-t border-fuchsia/30">
            <Link
              href="/premium/checkout"
              className="block w-full text-center border-2 border-fuchsia text-fuchsia font-mono font-bold uppercase text-sm tracking-[0.2em] py-4 hover:bg-fuchsia hover:text-void transition-all duration-200 animate-pulse-glow"
              style={{ boxShadow: '0 0 16px rgba(255,0,255,0.2)' }}
            >
              INITIATE_UPGRADE // STACK_SATS
            </Link>
          </div>
        </div>

        {/* Return link */}
        <div className="text-center">
          <Link
            href="/"
            className="font-mono text-[9px] text-muted uppercase tracking-[0.3em] hover:text-fuchsia transition-colors duration-200"
          >
            {'<< RETURN TO TERMINAL'}
          </Link>
        </div>

        <p className="text-center text-[8px] font-mono text-neutral-800 tracking-wider mt-8">
          // DEMO PROTOCOL — NO REAL SATS COLLECTED // SIMULATION ONLY
        </p>
      </div>
    </div>
  )
}
