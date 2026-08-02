import { useEffect, useRef } from 'react'

/**
 * A soft gold blob that trails the pointer inside the hero, lerped rather
 * than snapped so it reads as ambient light rather than a cursor follower.
 * Fine-pointer only, and off entirely under reduced-motion.
 */
export default function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let targetX = window.innerWidth * 0.7
    let targetY = 320
    let x = targetX
    let y = targetY
    let frame

    function onMove(e) {
      targetX = e.clientX
      targetY = e.clientY
    }
    function tick() {
      x += (targetX - x) * 0.06
      y += (targetY - y) * 0.06
      el.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`
      frame = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', onMove)
    frame = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 -z-10 h-[520px] w-[520px] rounded-full opacity-[0.35] blur-[90px]"
      style={{ background: 'radial-gradient(circle, #EACD89 0%, transparent 70%)' }}
    />
  )
}
