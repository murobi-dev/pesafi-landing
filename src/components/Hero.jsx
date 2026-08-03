import SplitText from './SplitText'
import WaitlistForm from './WaitlistForm'
import Reveal from './Reveal'

const headline = [
  { text: 'Your Money. Tracked, ', className: 'text-text' },
  { text: 'Not Guessed.', className: 'text-text-muted' },
]

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-[150px] sm:pt-[170px]">
      {/* Concentric rings — the file's decorative circles, anchored bottom-right
          exactly like the Figma frame (cluster at left 911/top 447 in a
          1440x1024 frame -> right -356px/bottom -308px off a 885px circle).
          Hidden on mobile, where they crowd a screen already busy with the
          device mockup. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-356px] bottom-[-308px] -z-20 hidden aspect-square w-[885px] max-w-none sm:block"
      >
        <div className="absolute inset-0 rounded-full" style={{ background: 'var(--vikoba-ring-1)' }} />
        <div className="absolute inset-[16%] rounded-full" style={{ background: 'var(--vikoba-ring-2)' }} />
        <div className="absolute inset-[28%] rounded-full" style={{ background: 'var(--vikoba-ring-3)' }} />
      </div>

      <div className="mx-auto flex max-w-[1100px] flex-col items-center px-6 text-center sm:px-10">
        <Reveal>
          {/* Compact badge with a live-status dot, same on every breakpoint —
              pulled closer to the headline below it than the Figma spacing. */}
          <button
            type="button"
            data-no-press
            className="mb-4 inline-flex cursor-default items-center gap-[7px] rounded-full bg-accent-chip px-[10.5px] py-[7px] sm:gap-[7.5px] sm:px-[11.25px] sm:py-[7.5px]"
          >
            <span className="relative flex size-[7px] sm:size-[7.5px]" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex size-[7px] rounded-full bg-accent sm:size-[7.5px]" />
            </span>
            <span className="text-[10.5px]/[14px] font-medium text-accent sm:text-[11.25px]/[15px]">Pesa inayoeleweka</span>
          </button>
        </Reveal>

        <SplitText
          as="h1"
          segments={headline}
          className="max-w-[1120px] text-[clamp(2.75rem,3.5vw+1.85rem,5.5rem)] font-semibold leading-[1.05] tracking-[-0.01em]"
        />

        <Reveal delay={60}>
          <p className="mx-auto mt-8 max-w-[560px] text-[12.75px]/[18px] font-medium text-text-soft sm:text-[17.1px]/[22.5px]">
            Track your money with AI that reads your mobile money texts, sorts your spending,
            and keeps your Vikoba in check. No manual entry. Just clarity.
          </p>
        </Reveal>

        <Reveal delay={110} className="mt-9">
          <WaitlistForm id="hero-waitlist" />
        </Reveal>

        {/* Cropped at roughly half height, same as the Figma frame — the
            phone bleeds off the bottom edge rather than shrinking to fit
            whole, so the screen's layout reads at real size. */}
        <Reveal delay={160} className="relative mt-16 w-full">
          <div className="animate-float relative mx-auto aspect-[1024/1049] w-[300px] overflow-hidden sm:w-[380px] lg:w-[420px]">
            <img
              src="/images/device-home.png"
              alt="PesaFi home screen on a phone: total expense, quick actions, and Vikoba groups"
              width={512}
              height={1049}
              className="w-full h-auto"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
