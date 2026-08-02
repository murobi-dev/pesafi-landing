import { scrollToId } from '../lib/useLenis'

const LINKS = [
  { label: 'Overview', id: 'showcase' },
  { label: 'How it works', id: 'how' },
  { label: 'Features', id: 'features' },
]

export default function Footer() {
  return (
    <footer className="border-t border-black/5 px-6 py-12 sm:px-10">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="text-[20px] font-bold tracking-tight text-text">PesaFi</p>
          <p className="mt-2 max-w-[260px] text-sub text-text-muted">Pesa inayoeleweka — money that makes sense.</p>
        </div>

        <nav className="flex gap-6" aria-label="Section links">
          {LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToId(link.id)}
              className="text-meta font-medium text-text-muted transition-colors hover:text-text"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <p className="text-sub text-text-faint">© {new Date().getFullYear()} PesaFi. All rights reserved.</p>
      </div>
    </footer>
  )
}
