'use client'

import { motion } from 'framer-motion'

interface GlitchTextProps {
  text: string
  className?: string
}

export default function GlitchText({ text, className = '' }: GlitchTextProps) {
  return (
    <motion.span
      className={`glitch-text relative inline-block ${className}`}
      data-text={text}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {text}
    </motion.span>
  )
}
