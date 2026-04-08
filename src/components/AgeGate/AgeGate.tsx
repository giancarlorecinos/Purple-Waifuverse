'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import GlitchText from './GlitchText'

export default function AgeGate() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [exiting, setExiting] = useState(false)

  async function handleEnter() {
    setLoading(true)
    await fetch('/api/verify-age', { method: 'POST' })
    router.push('/')
  }

  function handleExit() {
    setExiting(true)
    setTimeout(() => {
      window.location.href = 'https://www.google.com'
    }, 400)
  }

  return (
    <AnimatePresence>
      <motion.div
        key="age-gate"
        className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-void scanlines"
        initial={{ opacity: 0 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* CRT vignette */}
        <div className="pointer-events-none fixed inset-0 z-10" style={{
          background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.85) 100%)'
        }} />

        <div className="relative z-20 flex flex-col items-center gap-8 px-6 text-center max-w-xl">
          {/* Logo / Title */}
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="text-[10px] tracking-[0.4em] text-muted font-mono uppercase mb-2">
              // ENTERING THE WIRED
            </div>
            <h1 className="font-mono font-black uppercase text-5xl sm:text-7xl leading-none text-glow text-fuchsia">
              <GlitchText text="PURPLE" />
            </h1>
            <h1 className="font-mono font-black uppercase text-5xl sm:text-7xl leading-none text-glow-purple text-purple">
              <GlitchText text="WAIFUVERSE" />
            </h1>
          </motion.div>

          {/* Warning */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="border border-fuchsia/30 bg-dim px-6 py-4 text-left w-full"
          >
            <p className="text-[11px] font-mono text-pale leading-relaxed">
              <span className="text-fuchsia text-glow">// WARNING</span><br />
              THIS SITE CONTAINS EXPLICIT ADULT CONTENT (18+).<br />
              ALL CHARACTERS DEPICTED ARE FICTIONAL AND OVER 18.<br />
              BY ENTERING, YOU CONFIRM YOU ARE OF LEGAL AGE<br />
              IN YOUR JURISDICTION TO VIEW ADULT MATERIAL.
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full"
          >
            <button
              onClick={handleEnter}
              disabled={loading}
              className="flex-1 border border-fuchsia bg-void text-fuchsia font-mono font-bold uppercase text-sm tracking-widest py-4 px-6 transition-all duration-200 hover:bg-fuchsia hover:text-void hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '// LOADING...' : '[ ENTER // 18+ ]'}
            </button>
            <button
              onClick={handleExit}
              className="flex-1 border border-muted text-muted font-mono text-sm tracking-widest py-4 px-6 uppercase transition-all duration-200 hover:border-pale hover:text-pale"
            >
              [ EXIT ]
            </button>
          </motion.div>

          {/* Footer note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-[9px] font-mono text-muted tracking-wider"
          >
            // ADULTS ONLY // 18 U.S.C. 2257 COMPLIANCE // ALL CONTENT FICTIONAL
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
