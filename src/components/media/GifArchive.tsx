'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'

interface GifItem {
  id: string
  src: string
  title: string
  tags: string[]
}

interface GifArchiveProps {
  items: GifItem[]
}

const FUCHSIA = '#FF00FF'
const FUCHSIA_GLOW = '0 0 8px #FF00FF, 0 0 20px #FF00FF44'

function GifCard({ item }: { item: GifItem }) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative group overflow-hidden"
      style={{ border: `1px solid ${FUCHSIA}`, background: '#000' }}
    >
      <div className="relative w-full" style={{ aspectRatio: '1/1' }}>
        {/* Loading pulse */}
        {!loaded && !error && (
          <div className="absolute inset-0 bg-black animate-pulse flex items-center justify-center">
            <span className="font-mono text-[7px] uppercase tracking-widest animate-pulse" style={{ color: FUCHSIA }}>
              LOADING...
            </span>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black">
            <span className="font-mono text-[7px] uppercase tracking-widest text-center px-2"
              style={{ color: FUCHSIA, textShadow: FUCHSIA_GLOW }}>
              [SIGNAL_LOST]
            </span>
          </div>
        )}

        {/* GIF image */}
        {!error && (
          <Image
            src={item.src}
            alt={item.title}
            fill
            unoptimized
            loading="lazy"
            className="object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-300"
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
          />
        )}

        {/* Signal noise hover overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
            mixBlendMode: 'overlay',
          }}
        />

        {/* Scanline hover overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)',
          }}
        />

        {/* GIF badge */}
        <div className="absolute top-1.5 left-1.5 bg-black/90 border border-fuchsia/40 px-1.5 py-0.5 z-10">
          <span className="text-[7px] font-mono uppercase" style={{ color: FUCHSIA }}>GIF</span>
        </div>
      </div>

      {/* Footer */}
      <div className="px-2 py-1.5 border-t border-fuchsia/20">
        <p className="text-[8px] font-mono text-neutral-500 uppercase truncate tracking-wider">{item.title}</p>
        <div className="flex flex-wrap gap-1 mt-0.5">
          {item.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-[6px] font-mono text-neutral-700 uppercase border border-neutral-800 px-1 py-0.5">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function GifArchive({ items }: GifArchiveProps) {
  return (
    <section
      className="mt-16"
      style={{ animation: 'crt-flicker 8s ease-in-out infinite' }}
    >
      {/* Section header */}
      <div className="mb-6 border-b pb-5" style={{ borderColor: '#2a013c' }}>
        <p className="text-[9px] font-mono text-muted tracking-[0.4em] uppercase mb-1">
          // STATIC ARCHIVE
        </p>
        <h2
          className="font-mono font-black uppercase text-2xl sm:text-3xl leading-none"
          style={{ color: '#A020F0', textShadow: '0 0 8px #A020F066' }}
        >
          Sýndesmous Protocol
          <span className="text-fuchsia"> : GIF Archive</span>
        </h2>
        <p className="text-[9px] font-mono text-muted mt-2 tracking-wider">
          FRAGMENTED SIGNALS // {items.length} LOOPS RECOVERED
        </p>
      </div>

      {/* Irregular masonry-style grid — alternates column spans */}
      <div
        className="grid gap-3"
        style={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gridAutoRows: '160px',
        }}
      >
        {items.map((item, i) => (
          <div
            key={item.id}
            style={{
              // Every 5th item spans 2 columns for irregular feel
              gridColumn: i % 5 === 2 ? 'span 2' : 'span 1',
              gridRow: i % 7 === 4 ? 'span 2' : 'span 1',
            }}
          >
            <GifCard item={item} />
          </div>
        ))}
      </div>
    </section>
  )
}
