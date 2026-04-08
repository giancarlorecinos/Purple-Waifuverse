import type { MediaItem } from '@/lib/mediaTypes'
import MediaCard from './MediaCard'

interface MediaGridProps {
  items: MediaItem[]
  hasPass: boolean
}

export default function MediaGrid({ items, hasPass }: MediaGridProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <p className="text-[10px] font-mono text-muted uppercase tracking-widest">// NO SIGNAL DETECTED</p>
      </div>
    )
  }

  return (
    <div
      className="grid gap-4"
      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
    >
      {items.map(item => (
        <MediaCard key={item.id} item={item} hasPass={hasPass} />
      ))}
    </div>
  )
}
