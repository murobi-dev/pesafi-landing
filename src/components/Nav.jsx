import { useEffect, useState } from 'react'
import { scrollToId } from '../lib/useLenis'
import { useMagnetic } from '../lib/useMagnetic'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const magneticRef = useMagnetic(0.3)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-ink/70 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[86px] max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-[50px]">
        <a href="#top" className="text-[22px] font-bold tracking-tight text-text" onClick={(e) => { e.preventDefault(); scrollToId('top') }}>
          PesaFi
        </a>
        <button
          ref={magneticRef}
          onClick={() => scrollToId('hero-waitlist')}
          className="magnetic btn-primary flex h-[43px] items-center justify-center rounded-full px-[22px] text-btn font-medium"
        >
          Join Waitlist
        </button>
      </nav>
    </header>
  )
}
