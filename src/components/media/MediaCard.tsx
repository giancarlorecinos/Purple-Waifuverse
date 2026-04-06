'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import type { MediaItem } from '@/lib/mediaTypes'
import VideoPlayer from './VideoPlayer'
import AudioPlayer from './AudioPlayer'
import PassGate from '@/components/premium/PassGate'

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

export default function MediaCard({ item, hasPass }: MediaCardProps) {
  const isLocked = item.tier === 'premium' && !hasPass

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative border border-wire bg-dim group transition-all duration-200 hover:border-fuchsia/60 hover:-translate-y-0.5"
      style={{ boxShadow: 'none' }}
      whileHover={{ boxShadow: '0 0 8px rgba(255,0,255,0.25)' }}
    >
      {/* Media content */}
      <div className="relative overflow-hidden">
        {item.type === 'video' ? (
          <VideoPlayer item={item} />
        ) : item.type === 'audio' ? (
          <AudioPlayer item={item} />
        ) : (
          <div className="relative w-full" style={{ aspectRatio: item.aspectRatio ?? '1/1' }}>
            <Image
              src={item.src}
              alt={item.title}
              fill
              className="object-cover"
              unoptimized={item.type === 'gif'}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {/* Type badge */}
            <div className="absolute top-2 left-2 bg-void/90 border border-fuchsia/40 px-2 py-0.5">
              <span className="text-[9px] font-mono text-fuchsia uppercase">{TYPE_LABEL[item.type]}</span>
            </div>
          </div>
        )}

        {/* Premium lock overlay */}
        {isLocked && <PassGate compact />}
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
  )
}
