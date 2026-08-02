import Reveal from './Reveal'
import WaitlistForm from './WaitlistForm'
import SplitText from './SplitText'

export default function CTABand() {
  return (
    <section className="mx-auto max-w-[1100px] px-6 pb-24 sm:px-10 sm:pb-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-sheet px-8 py-16 text-center sm:px-16 sm:py-24" style={{ background: 'linear-gradient(180deg, #141414 0%, #000100 100%)' }}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-[320px] rounded-full opacity-20 blur-[80px]"
            style={{ background: '#DCAC3B' }}
          />
          <SplitText
            as="h2"
            segments={[{ text: 'Be first to try PesaFi.', className: 'text-white' }]}
            className="mx-auto max-w-[600px] text-[clamp(1.75rem,2vw+1.4rem,3rem)] font-semibold leading-tight tracking-[-0.015em]"
          />
          <p className="relative mx-auto mt-4 max-w-[420px] text-body font-medium text-white/60">
            No card, no spam — just an early seat when we open the doors.
          </p>
          <div className="relative mt-9 flex justify-center">
            <WaitlistForm id="cta-waitlist" size="large" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
