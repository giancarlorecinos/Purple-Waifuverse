import { ALL_MEDIA, AREA_VIDEOS, GIF_ARCHIVE } from '@/lib/mockData'
import { hasWaifuversePass } from '@/lib/cookies'
import MediaGrid from '@/components/media/MediaGrid'
import AreaVideos from '@/components/media/AreaVideos'
import GifArchive from '@/components/media/GifArchive'

export const metadata = {
  title: 'PURPLE WAIFUVERSE // THE WIRED',
}

export default async function HomePage() {
  const pass = await hasWaifuversePass()

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Section header */}
      <div className="mb-8 border-b border-wire pb-6">
        <p className="text-[10px] font-mono text-muted tracking-[0.3em] uppercase mb-1">
          // BROADCAST FEED
        </p>
        <h1 className="font-mono font-black uppercase text-4xl sm:text-5xl text-fuchsia text-glow leading-none">
          THE WIRED
        </h1>
        <p className="text-[11px] font-mono text-muted mt-2 tracking-wider">
          CURATED SIGNAL // {ALL_MEDIA.length} ENTRIES INDEXED
        </p>
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <span className="text-[9px] font-mono text-muted uppercase tracking-widest">// FILTER:</span>
        {['ALL', 'IMAGE', 'GIF', 'VIDEO', 'AUDIO'].map(f => (
          <button
            key={f}
            className="text-[10px] font-mono text-muted border border-wire px-3 py-1 uppercase tracking-wider hover:border-fuchsia hover:text-fuchsia transition-all"
          >
            {f}
          </button>
        ))}
      </div>

      {/* Main gallery */}
      <MediaGrid items={ALL_MEDIA} hasPass={pass} />

      {/* Area video expansion */}
      <AreaVideos videos={AREA_VIDEOS} />

      {/* GIF archive */}
      <GifArchive items={GIF_ARCHIVE} />
    </div>
  )
}
