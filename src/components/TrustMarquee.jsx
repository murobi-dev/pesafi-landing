const ITEMS = ['M-Pesa', 'Tigo Pesa', 'Airtel Money', 'Vikoba', 'Halo Pesa', 'Bank transfers']

function Row() {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center gap-10 text-title font-semibold text-text-faint">
          {item}
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
        </span>
      ))}
    </div>
  )
}

export default function TrustMarquee() {
  return (
    <div className="border-y border-black/5 py-7">
      <div className="fade-x flex overflow-hidden" style={{ '--fade-left': '0px', '--fade-right': '0px' }}>
        <div className="animate-marquee flex w-max">
          <Row />
          <Row />
        </div>
      </div>
    </div>
  )
}
