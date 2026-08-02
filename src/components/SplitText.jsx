import { useEffect, useMemo, useRef, useState } from 'react'

/**
 * Per-character reveal for a headline, built from `segments` (an array of
 * { text, className }) rather than one string, so a headline can carry two
 * colours — the app's "one ink, three strengths" system — and still animate
 * as a single continuous stagger across both.
 *
 * Words are kept in their own non-breaking span so the line wraps at word
 * boundaries; only the characters inside animate.
 */
export default function SplitText({ segments, as: Tag = 'p', className = '', delay = 0 }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const words = useMemo(() => {
    let globalIndex = 0
    const out = []
    segments.forEach((segment, segIndex) => {
      const parts = segment.text.split(/(\s+)/).filter((p) => p.length > 0)
      parts.forEach((part, partIndex) => {
        const isSpace = /^\s+$/.test(part)
        const chars = part.split('').map((char) => {
          const i = globalIndex++
          return { char, i }
        })
        out.push({ key: `${segIndex}-${partIndex}`, chars, isSpace, className: segment.className })
      })
    })
    return out
  }, [segments])

  return (
    <Tag ref={ref} className={`split-line ${className}`} style={{ '--split-delay': `${delay}ms` }}>
      {words.map((word) =>
        word.isSpace ? (
          <span key={word.key}> </span>
        ) : (
          <span key={word.key} className={`inline-block whitespace-nowrap ${word.className || ''}`}>
            {word.chars.map(({ char, i }) => (
              <span
                key={i}
                className={`split-char${inView ? ' is-in' : ''}`}
                style={{ '--i': i }}
              >
                {char}
              </span>
            ))}
          </span>
        ),
      )}
    </Tag>
  )
}
