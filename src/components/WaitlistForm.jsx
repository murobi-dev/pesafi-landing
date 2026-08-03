import { useEffect, useState } from 'react'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const BETA_APP_URL = 'https://app.pesafy.xyz'
const BETA_REDIRECT_MS = 1400
const WAITLIST_RESET_MS = 3200
const BETA_CAP = 50

/**
 * Beta is the primary ask, waitlist is the net underneath it — a capped
 * cohort proves the product survives a stranger's thumb; a waitlist only
 * proves someone was curious. Both submit the same field, distinguished by
 * which button triggered the native SubmitEvent (`submitter`), so there's
 * one input to fill in rather than two competing forms.
 *
 * The "50" above is a stated cap, not a live counter — an actual
 * decrementing "N spots left" needs a backend to track real signups, which
 * doesn't exist yet. A number that never moves as people join is worse than
 * no number, so this doesn't pretend to be one.
 */
export default function WaitlistForm({ id }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | invalid | loading | done
  const [intent, setIntent] = useState('beta') // beta | waitlist

  function onSubmit(e) {
    e.preventDefault()
    const chosenIntent = e.nativeEvent.submitter?.value === 'waitlist' ? 'waitlist' : 'beta'
    if (!EMAIL_RE.test(email)) {
      setStatus('invalid')
      return
    }
    setIntent(chosenIntent)
    setStatus('loading')
    window.setTimeout(() => setStatus('done'), 620)
  }

  // Beta is an onramp, not a receipt — it sends them straight into the app
  // rather than promising a later email. Waitlist has nowhere to send them,
  // so it's still a receipt: hand the field back after a beat so a second
  // signup (a different email, a typo fixed) doesn't need a page refresh.
  useEffect(() => {
    if (status !== 'done') return
    if (intent === 'beta') {
      const timer = window.setTimeout(() => {
        window.location.href = BETA_APP_URL
      }, BETA_REDIRECT_MS)
      return () => window.clearTimeout(timer)
    }
    const timer = window.setTimeout(() => {
      setStatus('idle')
      setEmail('')
    }, WAITLIST_RESET_MS)
    return () => window.clearTimeout(timer)
  }, [status, intent])

  const formId = `${id}-form`
  const busy = status === 'loading'

  if (status === 'done') {
    const checkmark = (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
        <circle cx="9" cy="9" r="9" fill="#37C65C" />
        <path d="M5.5 9.3 7.8 11.6 12.6 6.4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )

    // A real link, not just a JS timer — if the auto-redirect is slow or
    // blocked, there's still something to click straight to the app.
    if (intent === 'beta') {
      return (
        <a
          id={id}
          href={BETA_APP_URL}
          className="flex h-[46px] w-full max-w-[390px] items-center justify-center gap-2.5 rounded-full bg-surface px-6 card-edge transition-transform duration-150 active:scale-[0.98]"
        >
          {checkmark}
          <p className="text-btn font-medium text-text">You're in — taking you to the app…</p>
        </a>
      )
    }

    return (
      <div
        id={id}
        className="flex h-[46px] w-full max-w-[390px] items-center justify-center gap-2.5 rounded-full bg-surface px-6 card-edge"
        role="status"
      >
        {checkmark}
        <p className="text-btn font-medium text-text">You're on the list — we'll be in touch.</p>
      </div>
    )
  }

  return (
    <div id={id} className="flex w-full max-w-[390px] flex-col items-center gap-2.5">
      <form
        id={formId}
        onSubmit={onSubmit}
        className={`flex w-full items-center gap-1 rounded-full bg-surface p-[3px] pl-6 h-[46px] ${
          status === 'invalid' ? 'animate-shake' : ''
        }`}
        noValidate
      >
        <input
          type="email"
          required
          disabled={busy}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status === 'invalid') setStatus('idle')
          }}
          placeholder="Enter your email"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent text-body text-text placeholder:text-text-muted outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          name="intent"
          value="beta"
          disabled={busy}
          className="btn-primary flex h-full shrink-0 items-center justify-center rounded-full px-5 text-btn font-medium transition-transform duration-150"
        >
          {busy && intent === 'beta' ? 'Joining…' : 'Join Beta'}
        </button>
      </form>

      <p className="text-sub text-text-faint">Limited to the first {BETA_CAP} beta testers.</p>

      <button
        type="submit"
        form={formId}
        name="intent"
        value="waitlist"
        disabled={busy}
        className="text-meta font-medium text-text-muted underline-offset-4 transition-colors duration-150 hover:text-text hover:underline disabled:opacity-60"
      >
        {busy && intent === 'waitlist' ? 'Joining…' : 'Not now — join the waitlist instead'}
      </button>
    </div>
  )
}
