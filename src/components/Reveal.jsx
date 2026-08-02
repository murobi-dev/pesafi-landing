import { useReveal } from '../lib/useReveal'

export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children }) {
  const [ref, inView] = useReveal()
  return (
    <Tag
      ref={ref}
      data-reveal={inView ? 'true' : 'false'}
      style={{ '--reveal-delay': `${delay}ms` }}
      className={className}
    >
      {children}
    </Tag>
  )
}
