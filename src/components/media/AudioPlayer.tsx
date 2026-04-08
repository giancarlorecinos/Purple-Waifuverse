'use client'

import { useState, useRef } from 'react'
import type { MediaItem } from '@/lib/mediaTypes'

export default function AudioPlayer({ item }: { item: MediaItem }) {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  function toggle() {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setPlaying(p => !p)
  }

  return (
    <div className="w-full bg-dim border border-wire p-4 flex flex-col gap-3">
      <audio ref={audioRef} src={item.src} loop preload="none" />

      {/* Artist / Track */}
      <div>
        <p className="text-[9px] font-mono text-muted uppercase tracking-widest">
          {item.artist ?? 'UNKNOWN_ARTIST'}
        </p>
        <p className="text-[11px] font-mono text-pale uppercase truncate">{item.title}</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Play / Pause */}
        <button
          onClick={toggle}
          className="w-10 h-10 border border-fuchsia flex items-center justify-center text-fuchsia hover:bg-fuchsia hover:text-void transition-all shrink-0"
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? (
            // Pause icon
            <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
              <rect x="0" y="0" width="4" height="14" />
              <rect x="8" y="0" width="4" height="14" />
            </svg>
          ) : (
            // Play icon
            <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
              <polygon points="0,0 12,7 0,14" />
            </svg>
          )}
        </button>

        {/* Equalizer bars */}
        <div className="flex items-end gap-[3px] h-8">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="eq-bar w-1.5 bg-fuchsia origin-bottom"
              style={{
                height: `${60 + Math.random() * 40}%`,
                opacity: playing ? 1 : 0.3,
                animationPlayState: playing ? 'running' : 'paused',
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>

        {/* Duration */}
        {item.duration && (
          <span className="text-[10px] font-mono text-muted ml-auto">{item.duration}</span>
        )}
      </div>
    </div>
  )
}
