'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface AreaVideo {
  id: string
  src: string
  title: string
  area: string
  aspectRatio: '16/9'
}

interface AreaVideosProps {
  videos: AreaVideo[]
}

function VideoCard({ video }: { video: AreaVideo }) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group"
      style={{ border: '1px solid #FF00FF', background: '#000' }}
    >
      <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
        {/* Area label top-right */}
        <div className="absolute top-2 right-2 bg-black/90 border border-fuchsia/40 px-2 py-0.5 z-10">
          <span className="text-[7px] font-mono uppercase tracking-widest" style={{ color: '#A020F0' }}>
            AREA::{video.area}
          </span>
        </div>

        {/* VID badge */}
        <div className="absolute top-2 left-2 bg-black/90 border border-fuchsia/40 px-2 py-0.5 z-10">
          <span className="text-[7px] font-mono uppercase" style={{ color: '#FF00FF' }}>VID</span>
        </div>

        {!loaded && !error && (
          <div className="absolute inset-0 bg-black animate-pulse flex items-center justify-center">
            <span className="font-mono text-[7px] uppercase tracking-widest animate-pulse" style={{ color: '#FF00FF' }}>
              BUFFERING...
            </span>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black">
            <span className="font-mono text-[8px] uppercase text-center px-3" style={{ color: '#FF00FF', textShadow: '0 0 8px #FF00FF' }}>
              [STREAM_TERMINATED]
            </span>
          </div>
        )}

        {!error && (
          <video
            src={video.src}
            autoPlay
            loop
            muted
            playsInline
            onLoadedData={() => setLoaded(true)}
            onError={() => setError(true)}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-300"
          />
        )}

        {/* Glitch border flicker on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"
          style={{
            boxShadow: 'inset 0 0 20px rgba(255,0,255,0.15)',
            background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,0,255,0.02) 3px, rgba(255,0,255,0.02) 4px)',
          }}
        />
      </div>

      <div className="px-3 py-2 border-t border-fuchsia/20">
        <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: '#d4b3d4' }}>
          {video.title}
        </p>
      </div>
    </motion.div>
  )
}

export default function AreaVideos({ videos }: AreaVideosProps) {
  return (
    <section className="mt-14">
      <div className="mb-6 border-b pb-5" style={{ borderColor: '#2a013c' }}>
        <p className="text-[9px] font-mono text-muted tracking-[0.4em] uppercase mb-1">
          // EXPANDED TRANSMISSION
        </p>
        <h2
          className="font-mono font-black uppercase text-2xl sm:text-3xl leading-none"
          style={{ color: '#FF00FF', textShadow: '0 0 8px #FF00FF66' }}
        >
          Area Broadcasts
        </h2>
        <p className="text-[9px] font-mono text-muted mt-2 tracking-wider">
          LIVE FEEDS // {videos.length} SECTORS ONLINE
        </p>
      </div>

      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
      >
        {videos.map(v => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </section>
  )
}
