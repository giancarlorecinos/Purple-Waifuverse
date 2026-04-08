'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

const NAV = [
  { label: 'THE WIRED',      href: '/' },
  { label: 'WAIFUVERSE PASS', href: '/premium' },
]

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-fuchsia/20 bg-void/95 backdrop-blur-sm">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-[10px] font-mono text-muted">//</span>
          <span className="font-mono font-black uppercase text-sm tracking-widest text-fuchsia group-hover:text-glow transition-all">
            PURPLE WAIFUVERSE
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-0">
          {NAV.map((item, i) => (
            <span key={item.href} className="flex items-center">
              {i > 0 && <span className="text-muted text-xs font-mono px-2">/</span>}
              <Link
                href={item.href}
                className={clsx(
                  'font-mono text-[11px] uppercase tracking-widest px-3 py-1 border transition-all duration-150',
                  pathname === item.href
                    ? 'border-fuchsia text-fuchsia border-glow-subtle'
                    : 'border-transparent text-muted hover:text-pale hover:border-muted'
                )}
              >
                {item.label}
              </Link>
            </span>
          ))}
        </nav>

        {/* Status indicator */}
        <div className="flex items-center gap-2 text-[9px] font-mono text-muted">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-fuchsia animate-pulse" />
          ONLINE
        </div>
      </div>
    </header>
  )
}
