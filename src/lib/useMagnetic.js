import { useEffect, useRef } from 'react'

/**
 * Classic magnetic-button pull: the element leans toward the cursor while
 * it's inside the (padded) bounds and springs back on leave. Fine-pointer
 * only — a touch has no hover to pull toward.
 */
export function useMagnetic(strength = 0.35) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    function onMove(e) {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - (rect.left + rect.width / 2)
      const y = e.clientY - (rect.top + rect.height / 2)
      el.style.setProperty('--mx', `${x * strength}px`)
      el.style.setProperty('--my', `${y * strength}px`)
    }
    function onLeave() {
      el.style.setProperty('--mx', '0px')
      el.style.setProperty('--my', '0px')
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [strength])

  return ref
}
