import Reveal from './Reveal'

const FEATURES = [
  {
    title: 'Reads your M-Pesa texts',
    body: 'Forward the SMS. PesaFi’s AI parses the amount, merchant and category — nothing to type.',
    icon: (
      <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm3 3h10M7 12.5h10M7 16h6" stroke="#DCAC3B" strokeWidth="1.6" strokeLinecap="round" />
    ),
  },
  {
    title: 'Every shilling categorized',
    body: 'Food, transport, bills, airtime — sorted automatically, even from a messy Swahili receipt.',
    icon: (
      <path d="M12 3v3m0 12v3M5 12H3m18 0h-2m-2.6-6.4 1.4-1.4M7.2 16.8l-1.4 1.4m0-12.6 1.4 1.4m9.4 9.4 1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" stroke="#DCAC3B" strokeWidth="1.6" strokeLinecap="round" />
    ),
  },
  {
    title: 'Vikoba, organized',
    body: 'Track contributions and payout order for your rotating savings group — one shared pot, no spreadsheet.',
    icon: (
      <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm6 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20v-1a4 4 0 0 1 4-4h1m5 5v-1a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4v1" stroke="#DCAC3B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Budgets that track themselves',
    body: 'Set a limit per category once. Every logged expense moves the bar — nothing to update by hand.',
    icon: (
      <path d="M4 19V9m6 10V4m6 15v-7" stroke="#DCAC3B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
]

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-[1100px] px-6 py-24 sm:px-10 sm:py-32">
      <Reveal className="mx-auto max-w-[640px] text-center">
        <h2 className="text-[clamp(1.75rem,1.6vw+1.4rem,2.5rem)] font-semibold leading-tight tracking-[-0.015em] text-text">
          Built for how Tanzania actually pays.
        </h2>
        <p className="mt-4 text-body font-medium text-text-muted">
          M-Pesa, Tigo Pesa, Airtel Money and Vikoba — not a spreadsheet built for a different economy.
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FEATURES.map((feature, i) => (
          <Reveal
            key={feature.title}
            delay={i * 80}
            className="card-edge group rounded-card bg-surface p-8 transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="grid size-12 place-items-center rounded-full bg-accent-chip transition-transform duration-300 group-hover:scale-110">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                {feature.icon}
              </svg>
            </span>
            <h3 className="mt-6 text-option font-medium text-text">{feature.title}</h3>
            <p className="mt-2 text-body text-text-muted">{feature.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
