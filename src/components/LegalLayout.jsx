export default function LegalLayout({ title, updated, children }) {
  return (
    <div className="min-h-screen bg-ink">
      <header className="mx-auto flex h-[86px] max-w-[820px] items-center px-6 sm:px-10">
        <a href="/" className="text-[22px] font-bold tracking-tight text-text">
          Pesafy
        </a>
      </header>

      <main className="mx-auto max-w-[720px] px-6 pb-32 pt-8 sm:px-10 sm:pt-12">
        <h1 className="text-[clamp(1.75rem,1.6vw+1.4rem,2.5rem)] font-semibold tracking-[-0.015em] text-text">
          {title}
        </h1>
        <p className="mt-3 text-sub text-text-faint">Last updated {updated}</p>

        <div className="mt-10 flex flex-col gap-8 text-body text-text-soft [&_h2]:text-option [&_h2]:font-medium [&_h2]:text-text [&_p]:mt-3 [&_p:first-child]:mt-0">
          {children}
        </div>

        <a
          href="/"
          className="mt-16 inline-block text-meta font-medium text-text-muted transition-colors duration-150 hover:text-text hover:underline"
        >
          Back to home
        </a>
      </main>
    </div>
  )
}
