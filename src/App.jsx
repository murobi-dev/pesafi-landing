import { useLenis } from './lib/useLenis'
import Nav from './components/Nav'
import Hero from './components/Hero'
import TrustMarquee from './components/TrustMarquee'
import Features from './components/Features'
import Showcase from './components/Showcase'
import HowItWorks from './components/HowItWorks'
import CTABand from './components/CTABand'
import Footer from './components/Footer'

export default function App() {
  useLenis()

  return (
    <div className="min-h-screen bg-ink">
      <Nav />
      <main>
        <Hero />
        <TrustMarquee />
        <Features />
        <Showcase />
        <HowItWorks />
        <CTABand />
      </main>
      <Footer />
    </div>
  )
}
