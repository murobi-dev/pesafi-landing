import { useEffect } from 'react'
import Lenis from 'lenis'

/**
 * Drives the whole page's scroll through Lenis instead of the browser's
 * native scroll, so every anchor jump and scroll-linked effect below shares
 * one easing curve. Skipped under reduced-motion — Lenis's own smoothing is
 * exactly the motion that preference asks to remove.
 */
export function useLenis() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    })

    let frame
    function raf(time) {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    window.__lenis = lenis

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])
}

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -24 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
