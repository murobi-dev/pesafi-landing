import Reveal from './Reveal'
import { useTilt } from '../lib/useTilt'

const ROWS = [
  {
    eyebrow: 'Overview',
    title: 'One screen for the whole picture.',
    body: 'Income, savings, budget and the week’s cashflow — read at a glance, updated the moment a transaction lands. The AI insight card tells you what changed and why, not just what the number is.',
    points: ['Savings & budget progress, side by side', 'A weekly cashflow line, not a spreadsheet', 'Insights that name the evidence behind them'],
    image: '/images/screen-overview.png',
    ratio: '860 / 1050',
  },
  {
    eyebrow: 'Expenses',
    title: 'Every shilling, already sorted.',
    body: 'Forward the M-Pesa text or scan the receipt. PesaFi reads the merchant, the amount and the category — Food, Transport, Bills — so the list builds itself.',
    points: ['Category donut that actually filters', 'Search by title, merchant or item', 'Categorized per item, not per receipt'],
    image: '/images/screen-expenses.png',
    ratio: '860 / 1500',
    reverse: true,
  },
  {
    eyebrow: 'Vikoba',
    title: 'Your chama, without the ledger book.',
    body: 'One shared pot, one contribution schedule, one source of truth for who has paid. Invite with a code — no spreadsheet passed around the group chat.',
    points: ['Group pot totals contributions automatically', 'Paid badges that can’t drift from the history', 'A single invite code per group'],
    image: '/images/screen-vikoba.png',
    ratio: '860 / 1500',
  },
]

function ShowcaseImage({ src, ratio }) {
  const tiltRef = useTilt(5)
  return (
    <div
      ref={tiltRef}
      className="relative mx-auto w-full max-w-[340px] overflow-hidden rounded-card bg-surface card-edge transition-transform duration-300 ease-out will-change-transform"
      style={{ aspectRatio: ratio }}
    >
      <img src={src} alt="" className="absolute inset-0 h-auto w-full object-cover object-top" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--color-surface))' }}
      />
    </div>
  )
}

export default function Showcase() {
  return (
    <section id="showcase" className="mx-auto max-w-[1100px] px-6 py-24 sm:px-10 sm:py-32">
      <Reveal className="mx-auto max-w-[640px] text-center">
        <h2 className="text-[clamp(1.75rem,1.6vw+1.4rem,2.5rem)] font-semibold leading-tight tracking-[-0.015em] text-text">
          Inside the app.
        </h2>
      </Reveal>

      <div className="mt-16 flex flex-col gap-24">
        {ROWS.map((row) => (
          <div
            key={row.eyebrow}
            className={`flex flex-col items-center gap-10 lg:flex-row lg:gap-16 ${
              row.reverse ? 'lg:flex-row-reverse' : ''
            }`}
          >
            <Reveal className="w-full lg:w-1/2">
              <ShowcaseImage src={row.image} ratio={row.ratio} />
            </Reveal>
            <Reveal delay={100} className="w-full lg:w-1/2">
              <p className="text-btn font-medium text-accent">{row.eyebrow}</p>
              <h3 className="mt-3 text-[clamp(1.5rem,1.2vw+1.2rem,2rem)] font-semibold tracking-[-0.015em] text-text">
                {row.title}
              </h3>
              <p className="mt-4 text-body text-text-muted">{row.body}</p>
              <ul className="mt-6 flex flex-col gap-3">
                {row.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-body text-text">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="mt-0.5 shrink-0">
                      <circle cx="9" cy="9" r="9" fill="var(--color-accent-chip)" />
                      <path d="M5.5 9.3 7.8 11.6 12.6 6.4" stroke="#DCAC3B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  )
}
