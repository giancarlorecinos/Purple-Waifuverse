'use client'

import { useState, useRef } from 'react'
import type { MediaItem } from '@/lib/mediaTypes'

export default function VideoPlayer({ item }: { item: MediaItem }) {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  function toggle() {
    if (!videoRef.current) return
    if (playing) {
      videoRef.current.pause()
    } else {
      videoRef.current.play()
    }
    setPlaying(p => !p)
  }

  return (
    <div className="relative w-full group bg-void overflow-hidden">
      <video
        ref={videoRef}
        src={item.src}
        poster={item.thumbnail}
        muted
        loop
        playsInline
        preload="none"
        className="w-full h-full object-cover"
        onClick={toggle}
      />

      {/* Overlay controls */}
      <div
        className="absolute inset-0 flex items-center justify-center bg-void/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
        onClick={toggle}
      >
        <button
          className="w-14 h-14 border border-fuchsia bg-void/80 flex items-center justify-center text-fuchsia hover:bg-fuchsia hover:text-void transition-all"
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? (
            <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
              <rect x="0" y="0" width="5" height="16" />
              <rect x="9" y="0" width="5" height="16" />
            </svg>
          ) : (
            <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
              <polygon points="0,0 14,8 0,16" />
            </svg>
          )}
        </button>
      </div>

      {/* Duration badge */}
      {item.duration && (
        <div className="absolute bottom-2 right-2 bg-void/90 border border-wire px-2 py-0.5">
          <span className="text-[9px] font-mono text-muted">{item.duration}</span>
        </div>
      )}

      {/* Type badge */}
      <div className="absolute top-2 left-2 bg-void/90 border border-fuchsia/40 px-2 py-0.5">
        <span className="text-[9px] font-mono text-fuchsia uppercase">VIDEO</span>
      </div>
    </div>
  )
}
