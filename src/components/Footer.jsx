export default function Footer() {
  return (
    <footer className="border-t border-black/5 px-6 py-6 sm:px-10">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="text-sub text-text-faint">© {new Date().getFullYear()} Pesafy. All rights reserved.</p>
        <nav className="flex gap-5" aria-label="Legal">
          <a href="/terms/" className="text-sub text-text-faint transition-colors duration-150 hover:text-text">
            Terms of Service
          </a>
          <a href="/privacy/" className="text-sub text-text-faint transition-colors duration-150 hover:text-text">
            Privacy Policy
          </a>
        </nav>
      </div>
    </footer>
  )
}
