import SplitText from './SplitText'
import WaitlistForm from './WaitlistForm'
import CursorGlow from './CursorGlow'
import Reveal from './Reveal'

const headline = [
  { text: 'Your Money. Tracked, ', className: 'text-text' },
  { text: 'Not Guessed.', className: 'text-text-muted' },
]

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-[150px] pb-20 sm:pt-[170px]">
      <CursorGlow />

      {/* Concentric rings — the file's decorative circles, tucked bottom-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[28vw] top-[22vw] -z-20 aspect-square w-[92vw] max-w-[900px] sm:-right-[20vw] sm:top-[18vw] lg:right-[-18%] lg:top-[28%]"
      >
        <div className="absolute inset-0 rounded-full" style={{ background: 'var(--vikoba-ring-1)' }} />
        <div className="absolute inset-[16%] rounded-full" style={{ background: 'var(--vikoba-ring-2)' }} />
        <div
          className="absolute inset-[28%] rounded-full"
          style={{ background: 'var(--vikoba-ring-3)', animation: 'drift 60s linear infinite' }}
        />
      </div>

      <div className="mx-auto flex max-w-[1100px] flex-col items-center px-6 text-center sm:px-10">
        <Reveal>
          <button
            type="button"
            data-no-press
            className="mb-8 inline-flex cursor-default items-center gap-2.5 rounded-full bg-accent-chip px-[15px] py-2.5"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M15.75 5.25H14.7L13.5 4.05V2.25C13.5 1.8375 13.1625 1.5 12.75 1.5H12C10.92 1.5 9.9375 2.085 9.4125 3H6.75C3.855 3 1.5 5.355 1.5 8.25C1.5 8.4375 1.515 12.96 3.0825 16.0875C3.14482 16.2112 3.24018 16.3152 3.358 16.388C3.47582 16.4608 3.6115 16.4996 3.75 16.5H6C6.4125 16.5 6.75 16.1625 6.75 15.75V13.5H9.75V15.75C9.75 16.1625 10.0875 16.5 10.5 16.5H12.75C12.9975 16.5 13.2375 16.3725 13.3725 16.1625C14.5275 14.43 14.9325 12.33 15.075 11.25H15.75C16.1625 11.25 16.5 10.9125 16.5 10.5V6C16.5 5.5875 16.1625 5.25 15.75 5.25ZM9 7.5H4.5V6H9V7.5ZM12 8.25C11.5875 8.25 11.25 7.9125 11.25 7.5C11.25 7.0875 11.5875 6.75 12 6.75C12.4125 6.75 12.75 7.0875 12.75 7.5C12.75 7.9125 12.4125 8.25 12 8.25Z"
                fill="#DCAC3B"
              />
            </svg>
            <span className="text-btn font-medium text-accent">Pesa inayoeleweka</span>
          </button>
        </Reveal>

        <SplitText
          as="h1"
          segments={headline}
          className="max-w-[1080px] text-[clamp(2.5rem,3.2vw+1.75rem,5rem)] font-semibold leading-[1.05] tracking-[-0.01em]"
        />

        <Reveal delay={80}>
          <p className="mx-auto mt-8 max-w-[560px] text-body font-medium text-text-soft">
            Track your money with AI that reads your M-Pesa texts, sorts your spending, and
            keeps your Vikoba in check. No manual entry. Just clarity.
          </p>
        </Reveal>

        <Reveal delay={140} className="mt-9">
          <WaitlistForm id="hero-waitlist" />
        </Reveal>

        <Reveal delay={200} className="relative mt-16 w-full">
          <img
            src="/images/device-home.png"
            alt="PesaFi home screen on a phone: total expense, quick actions, and Vikoba groups"
            width={512}
            height={1049}
            className="animate-float relative z-10 mx-auto h-auto w-[260px] max-w-full drop-shadow-[0_40px_80px_rgba(20,20,20,0.14)] sm:w-[320px] lg:w-[360px]"
          />
        </Reveal>
      </div>
    </section>
  )
}
