export default function Footer() {
  return (
    <footer className="border-t border-fuchsia mt-16">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Legal warnings */}
        <div className="space-y-1 mb-6">
          <p className="text-[10px] font-mono text-fuchsia/70 tracking-wider uppercase">
            // 18+ ONLY — ALL CHARACTERS ARE FICTIONAL AND OVER 18
          </p>
          <p className="text-[10px] font-mono text-muted tracking-wider uppercase">
            // THIS SITE CONTAINS EXPLICIT ADULT CONTENT. VIEWER DISCRETION IS ADVISED.
          </p>
          <p className="text-[10px] font-mono text-muted tracking-wider">
            // IN COMPLIANCE WITH 18 U.S.C. § 2257: ALL PERFORMERS ARE OVER 18.
            RECORDS ARE MAINTAINED BY PURPLE WAIFUVERSE LLC.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-6">
          {[
            { label: 'TERMS OF SERVICE',  href: '#' },
            { label: 'PRIVACY POLICY',    href: '#' },
            { label: 'DMCA',              href: '#' },
            { label: '2257 COMPLIANCE',   href: '#' },
            { label: 'CONTENT REMOVAL',   href: '#' },
            { label: 'SUPPORT',           href: '#' },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-[10px] font-mono text-muted uppercase tracking-widest hover:text-fuchsia transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-wire pt-4 flex flex-col sm:flex-row justify-between gap-2">
          <p className="text-[9px] font-mono text-muted tracking-wider">
            © 2026 PURPLE WAIFUVERSE — ALL RIGHTS RESERVED
          </p>
          <p className="text-[9px] font-mono text-muted tracking-wider">
            // WIREDCORE // LAINCORE // 404LAB AESTHETIC
          </p>
        </div>
      </div>
    </footer>
  )
}
