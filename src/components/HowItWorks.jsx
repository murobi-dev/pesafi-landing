import Reveal from './Reveal'

const STEPS = [
  {
    n: '01',
    title: 'Forward the message',
    body: 'Every M-Pesa, Tigo Pesa or Airtel Money confirmation you get — forward it, or snap the receipt.',
  },
  {
    n: '02',
    title: 'AI reads and sorts it',
    body: 'Amount, merchant, category, tax — pulled out and filed in seconds. No form to fill in.',
  },
  {
    n: '03',
    title: 'See it, act on it',
    body: 'Your budget, your Vikoba, your savings goal — all updated, with a clear reason for what changed.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-[1100px] px-6 sm:px-10">
        <Reveal className="mx-auto max-w-[560px] text-center">
          <h2 className="text-[clamp(1.75rem,1.6vw+1.4rem,2.5rem)] font-semibold leading-tight tracking-[-0.015em] text-text">
            No manual entry. Ever.
          </h2>
          <p className="mt-4 text-body font-medium text-text-muted">
            Three steps, and the last one is the only one that's yours.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 100} className="relative">
              <span className="text-[64px] font-semibold leading-none tracking-[-0.02em] text-accent-chip">
                {step.n}
              </span>
              <h3 className="mt-4 text-option font-medium text-text">{step.title}</h3>
              <p className="mt-2 text-body text-text-muted">{step.body}</p>
              {i < STEPS.length - 1 && (
                <span className="absolute right-[-24px] top-6 hidden text-text-faint sm:block" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10h12m0 0-4-4m4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
