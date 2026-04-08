'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

type Step = 'form' | 'processing' | 'success'

export default function CheckoutModal() {
  const router = useRouter()
  const [step, setStep]   = useState<Step>('form')
  const [form, setForm]   = useState({ name: '', card: '', expiry: '', cvv: '' })
  const [errors, setErrors] = useState<Partial<typeof form>>({})

  function validate() {
    const e: Partial<typeof form> = {}
    if (!form.name.trim())          e.name   = 'REQUIRED'
    if (form.card.replace(/\s/g,'').length < 16) e.card = 'INVALID CARD'
    if (!form.expiry.match(/^\d{2}\/\d{2}$/))    e.expiry = 'MM/YY'
    if (form.cvv.length < 3)        e.cvv    = 'INVALID'
    return e
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setStep('processing')
    await new Promise(r => setTimeout(r, 2000)) // simulate processing

    await fetch('/api/unlock-pass', { method: 'POST' })
    setStep('success')

    await new Promise(r => setTimeout(r, 2000))
    router.push('/premium')
    router.refresh()
  }

  function formatCard(v: string) {
    return v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()
  }

  function formatExpiry(v: string) {
    const digits = v.replace(/\D/g,'').slice(0,4)
    return digits.length > 2 ? `${digits.slice(0,2)}/${digits.slice(2)}` : digits
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <AnimatePresence mode="wait">
          {step === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="mb-6">
                <p className="text-[10px] font-mono text-muted uppercase tracking-[0.3em] mb-1">
                  // SECURE TRANSACTION
                </p>
                <h2 className="font-mono font-black uppercase text-3xl text-fuchsia text-glow">
                  UNLOCK PASS
                </h2>
                <p className="text-[10px] font-mono text-muted mt-1 border border-fuchsia/20 bg-dim px-3 py-2">
                  ⚠ DEMO SIMULATION — NO REAL PAYMENT IS PROCESSED
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <Field
                  label="CARDHOLDER NAME"
                  value={form.name}
                  error={errors.name}
                  onChange={v => setForm(f => ({ ...f, name: v }))}
                  placeholder="FULL NAME"
                />

                {/* Card number */}
                <Field
                  label="CARD NUMBER"
                  value={form.card}
                  error={errors.card}
                  onChange={v => setForm(f => ({ ...f, card: formatCard(v) }))}
                  placeholder="0000 0000 0000 0000"
                  inputMode="numeric"
                />

                <div className="grid grid-cols-2 gap-4">
                  <Field
                    label="EXPIRY"
                    value={form.expiry}
                    error={errors.expiry}
                    onChange={v => setForm(f => ({ ...f, expiry: formatExpiry(v) }))}
                    placeholder="MM/YY"
                    inputMode="numeric"
                  />
                  <Field
                    label="CVV"
                    value={form.cvv}
                    error={errors.cvv}
                    onChange={v => setForm(f => ({ ...f, cvv: v.replace(/\D/g,'').slice(0,4) }))}
                    placeholder="000"
                    inputMode="numeric"
                    type="password"
                  />
                </div>

                {/* Price summary */}
                <div className="border border-wire bg-dim px-4 py-3 flex justify-between">
                  <span className="text-[11px] font-mono text-muted uppercase">WAIFUVERSE PASS / MONTHLY</span>
                  <span className="text-[11px] font-mono text-fuchsia font-bold">$9.99</span>
                </div>

                <button
                  type="submit"
                  className="w-full border border-fuchsia text-fuchsia font-mono font-bold uppercase tracking-widest py-4 hover:bg-fuchsia hover:text-void hover:shadow-glow transition-all duration-200"
                >
                  [ CONFIRM // UNLOCK ]
                </button>
              </form>
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-6 py-12"
            >
              <div className="w-16 h-16 border-2 border-fuchsia border-t-transparent rounded-full animate-spin" />
              <div className="text-center">
                <p className="font-mono font-bold text-fuchsia text-glow uppercase tracking-widest">
                  PROCESSING
                </p>
                <p className="text-[10px] font-mono text-muted mt-1 animate-pulse">
                  // AUTHENTICATING TRANSACTION...
                </p>
              </div>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-6 py-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-20 h-20 border-2 border-fuchsia flex items-center justify-center text-fuchsia text-4xl text-glow"
              >
                ✓
              </motion.div>
              <div>
                <p className="font-mono font-black text-fuchsia text-glow uppercase text-2xl tracking-widest">
                  ACCESS GRANTED
                </p>
                <p className="text-[11px] font-mono text-muted mt-2">
                  // REDIRECTING TO PREMIUM ARCHIVE...
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ─ Field helper ─────────────────────────────────────────
function Field({
  label, value, error, onChange, placeholder, inputMode, type = 'text'
}: {
  label: string
  value: string
  error?: string
  onChange: (v: string) => void
  placeholder?: string
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode']
  type?: string
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between">
        <label className="text-[9px] font-mono text-muted uppercase tracking-widest">{label}</label>
        {error && <span className="text-[9px] font-mono text-fuchsia uppercase">{error}</span>}
      </div>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        className="bg-void border border-wire text-pale font-mono text-[12px] px-3 py-2.5 focus:border-fuchsia focus:outline-none placeholder:text-muted/40 transition-colors"
        style={{ boxShadow: 'none' }}
        onFocus={e => (e.target.style.boxShadow = '0 0 6px rgba(255,0,255,0.3)')}
        onBlur={e => (e.target.style.boxShadow = 'none')}
      />
    </div>
  )
}
