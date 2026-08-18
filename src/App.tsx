import { useEffect } from 'react'
import LiveRegion from './components/a11y/LiveRegion'
import Navbar from './components/layout/Navbar'
import { scrollToSection } from './utils/scrollToSection'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Technology from './components/sections/Technology'
import Capabilities from './components/sections/Capabilities'
import Statistics from './components/sections/Statistics'
import FinalCTA from './components/sections/FinalCTA'

const App = () => {
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return

    requestAnimationFrame(() => scrollToSection(hash, 'auto'))
  }, [])

  return (
    <>
      <LiveRegion />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-teal-500 focus:px-4 focus:py-2 focus:text-nova-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nova-950"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Technology />
        <Capabilities />
        <Statistics />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

export default App
