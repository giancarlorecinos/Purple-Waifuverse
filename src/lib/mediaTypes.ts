export type MediaType = 'image' | 'gif' | 'video' | 'audio'
export type MediaTier = 'free' | 'premium'

export interface MediaItem {
  id: string
  type: MediaType
  src: string
  thumbnail?: string
  title: string
  tags: string[]
  tier: MediaTier
  aspectRatio?: '16/9' | '4/3' | '1/1' | '3/4' | '9/16'
  duration?: string  // for video/audio, e.g. "3:42"
  artist?: string    // for audio
}
