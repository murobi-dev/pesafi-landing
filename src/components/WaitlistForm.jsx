import { useEffect, useState } from 'react'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CONFIRMATION_MS = 3200

export default function WaitlistForm({ id, size = 'default' }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | invalid | loading | done

  function onSubmit(e) {
    e.preventDefault()
    if (!EMAIL_RE.test(email)) {
      setStatus('invalid')
      return
    }
    setStatus('loading')
    window.setTimeout(() => setStatus('done'), 620)
  }

  // The confirmation is a receipt, not a new resting state — hand the field
  // back so a second signup (a different email, a typo fixed) doesn't need
  // a page refresh to get there.
  useEffect(() => {
    if (status !== 'done') return
    const timer = window.setTimeout(() => {
      setStatus('idle')
      setEmail('')
    }, CONFIRMATION_MS)
    return () => window.clearTimeout(timer)
  }, [status])

  const isLarge = size === 'large'

  if (status === 'done') {
    return (
      <div
        id={id}
        className={`flex items-center justify-center gap-2.5 rounded-full bg-surface px-6 ${
          isLarge ? 'h-14' : 'h-[46px]'
        } w-full max-w-[390px] card-edge`}
        role="status"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
          <circle cx="9" cy="9" r="9" fill="#37C65C" />
          <path d="M5.5 9.3 7.8 11.6 12.6 6.4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="text-btn font-medium text-text">You're on the list — we'll be in touch.</p>
      </div>
    )
  }

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      className={`flex w-full max-w-[390px] items-center gap-1 rounded-full bg-surface p-[3px] pl-6 ${
        isLarge ? 'h-14' : 'h-[46px]'
      } ${status === 'invalid' ? 'animate-shake' : ''}`}
      noValidate
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          if (status === 'invalid') setStatus('idle')
        }}
        placeholder="Enter your email"
        aria-label="Email address"
        className="min-w-0 flex-1 bg-transparent text-body text-text placeholder:text-text-muted outline-none"
      />
      <button
        type="submit"
        className="btn-primary flex h-full shrink-0 items-center justify-center rounded-full px-5 text-btn font-medium transition-transform duration-150"
      >
        {status === 'loading' ? 'Joining…' : 'Join Waitlist'}
      </button>
    </form>
  )
}
