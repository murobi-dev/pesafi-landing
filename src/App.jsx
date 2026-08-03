import { useLenis } from './lib/useLenis'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Footer from './components/Footer'

export default function App() {
  useLenis()

  return (
    <div className="min-h-screen bg-ink">
      <Nav />
      <main>
        <Hero />
      </main>
      <Footer />
    </div>
  )
}
