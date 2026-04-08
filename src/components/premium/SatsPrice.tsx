'use client'

import { useEffect, useState } from 'react'

const USD_PRICE = 21
const FALLBACK_SATS = 50_000

export default function SatsPrice() {
  const [sats, setSats] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [isFallback, setIsFallback] = useState(false)

  useEffect(() => {
    fetch('https://api.coindesk.com/v1/bpi/currentprice.json')
      .then(res => res.json())
      .then(data => {
        const btcPrice: number = data.bpi.USD.rate_float
        setSats(Math.round((USD_PRICE / btcPrice) * 100_000_000))
      })
      .catch(() => {
        setSats(FALLBACK_SATS)
        setIsFallback(true)
      })
      .finally(() => setLoading(false))
  }, [])

  const displaySats = sats ?? FALLBACK_SATS

  return (
    <div className="text-center">
      <p className="text-[10px] font-mono text-muted uppercase tracking-[0.3em] mb-2">
        // ONE-TIME SACRIFICE
      </p>
      <p className="text-[12px] font-mono text-neutral-600 tracking-wider">
        ${USD_PRICE}.00 USD
      </p>

      {loading ? (
        <p
          className="font-mono font-black text-2xl sm:text-3xl mt-4 mb-1 animate-glitch"
          style={{ color: '#FF00FF', textShadow: '0 0 8px #FF00FF' }}
        >
          CALCULATING...
        </p>
      ) : (
        <p
          className="font-mono font-black text-5xl sm:text-6xl mt-3 animate-pulse-glow leading-none"
          style={{ color: '#FF00FF' }}
        >
          {displaySats.toLocaleString()}
        </p>
      )}

      <p className="text-[12px] font-mono text-fuchsia uppercase tracking-[0.4em] mt-2">
        SATOSHIS
      </p>

      {!loading && !isFallback && (
        <p className="text-[8px] font-mono text-neutral-700 mt-3 tracking-wider">
          // LIVE RATE VIA COINDESK ORACLE
        </p>
      )}
      {!loading && isFallback && (
        <p
          className="text-[8px] font-mono mt-3 tracking-wider animate-pulse"
          style={{ color: '#A020F0' }}
        >
          [WARNING: ORACLE_DISCONNECTED — USING_CACHE]
        </p>
      )}
    </div>
  )
}
