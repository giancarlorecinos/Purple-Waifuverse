'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'
import type { MediaItem } from '@/lib/mediaTypes'
import AudioPlayer from './AudioPlayer'

interface MediaCardProps {
  item: MediaItem
  hasPass: boolean
}

const TYPE_LABEL: Record<MediaItem['type'], string> = {
  image: 'IMG',
  gif:   'GIF',
  video: 'VID',
  audio: 'AUD',
}

const FUCHSIA = '#FF00FF'
const FUCHSIA_GLOW = '0 0 8px #FF00FF, 0 0 20px #FF00FF'

function getCleanUrl(src: string): string {
  let url = src.trim()
  url = url.replace(/([^:])\/\/+/g, '$1/')
  console.warn('Wired Connection Check:', url)
  return url
}

function LoadingSkeleton() {
  return (
    <div
      className="absolute inset-0 bg-black animate-pulse flex items-center justify-center"
      style={{ border: '1px solid #FF00FF', boxShadow: 'inset 0 0 24px rgba(255,0,255,0.08)' }}
    >
      <span
        className="font-mono text-[8px] uppercase tracking-[0.3em] animate-pulse"
        style={{ color: FUCHSIA }}
      >
        LOADING...
      </span>
    </div>
  )
}

function DataCorrupt() {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center bg-black gap-2"
      style={{ border: '1px solid #FF00FF' }}
    >
      <span
        className="font-mono text-[9px] uppercase tracking-widest text-center px-2 leading-relaxed"
        style={{ color: FUCHSIA, textShadow: FUCHSIA_GLOW }}
      >
        [SYSTEM_ERROR: DATA_REDACTED]
      </span>
      <span className="font-mono text-[7px] text-neutral-500 uppercase tracking-wider animate-pulse">
        ▌signal terminated▐
      </span>
    </div>
  )
}

export default function MediaCard({ item, hasPass }: MediaCardProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [imgError, setImgError] = useState(false)
  const isLocked = item.tier === 'premium' && !hasPass
  const cleanSrc = getCleanUrl(item.src)

  return (
    <Link href="/waifuverse-pass" className="block cursor-pointer">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative border border-wire bg-dim group transition-all duration-200 hover:border-fuchsia/60 hover:-translate-y-0.5"
        style={{ boxShadow: 'none' }}
        whileHover={{ boxShadow: '0 0 12px rgba(255,0,255,0.3)' }}
      >
        {/* Media content */}
        <div
          className="relative overflow-hidden transition-transform duration-300 group-hover:scale-[1.03]"
          style={{ border: `1px solid ${FUCHSIA}` }}
        >
          {item.type === 'video' ? (
            <div className="relative w-full" style={{ aspectRatio: item.aspectRatio ?? '16/9' }}>
              {isLoading && <LoadingSkeleton />}
              <video
                src={cleanSrc}
                autoPlay
                loop
                muted
                playsInline
                onLoadedData={() => setIsLoading(false)}
                onError={() => { setIsLoading(false); setImgError(true) }}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-300"
              />
              {imgError && <DataCorrupt />}
              <div className="absolute top-2 left-2 bg-void/90 border border-fuchsia/40 px-2 py-0.5 z-10">
                <span className="text-[9px] font-mono text-fuchsia uppercase">{TYPE_LABEL[item.type]}</span>
              </div>
            </div>
          ) : item.type === 'audio' ? (
            <AudioPlayer item={item} />
          ) : (
            <div className="relative w-full" style={{ aspectRatio: item.aspectRatio ?? '1/1' }}>
              {imgError ? (
                <DataCorrupt />
              ) : (
                <>
                  {isLoading && <LoadingSkeleton />}
                  <Image
                    src={cleanSrc}
                    alt={item.title}
                    fill
                    loading="lazy"
                    unoptimized
                    className="object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-300"
                    onLoad={() => setIsLoading(false)}
                    onError={() => { setIsLoading(false); setImgError(true) }}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </>
              )}
              <div className="absolute top-2 left-2 bg-void/90 border border-fuchsia/40 px-2 py-0.5 z-10">
                <span className="text-[9px] font-mono text-fuchsia uppercase">{TYPE_LABEL[item.type]}</span>
              </div>
            </div>
          )}

          {/* Hover CTA overlay — appears on hover for all cards */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center z-30 pointer-events-none">
            <span
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-center px-3 animate-pulse"
              style={{ color: FUCHSIA, textShadow: FUCHSIA_GLOW }}
            >
              [ ACCESS_RESTRICTED ]<br />
              <span className="text-[8px] tracking-widest">GET_PASS_TO_VIEW</span>
            </span>
          </div>

          {/* Premium lock overlay */}
          {isLocked && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 z-20">
              <span
                className="font-mono text-[11px] uppercase tracking-widest text-center px-4 leading-relaxed"
                style={{ color: FUCHSIA, textShadow: FUCHSIA_GLOW }}
              >
                LOCKED //<br />WAIFUVERSE PASS
              </span>
            </div>
          )}
        </div>

        {/* Card footer */}
        <div className="px-3 py-2 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-mono text-pale uppercase truncate tracking-wider">
              {item.title}
            </p>
            <div className="flex flex-wrap gap-1 mt-1">
              {item.tags.slice(0, 3).map(tag => (
                <span key={tag} className="text-[8px] font-mono text-muted uppercase border border-wire px-1.5 py-0.5">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          {item.tier === 'premium' && (
            <span className="shrink-0 text-[8px] font-mono text-fuchsia border border-fuchsia/50 px-1.5 py-0.5 uppercase">
              PASS
            </span>
          )}
        </div>
      </motion.div>
    </Link>
  )
}
