import React from 'react'
import { useSmoothScroll } from './lib/useSmoothScroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import EditorialStatement from './components/EditorialStatement'
import Services from './components/Services'
import FeaturedWork from './components/FeaturedWork'
import Booking from './components/Booking'
import Footer from './components/Footer'

export default function App() {
  // Sets up Lenis smooth scrolling + GSAP ScrollTrigger sync (reduced-motion aware)
  useSmoothScroll()

  return (
    <div className="relative bg-ivory text-ink antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <EditorialStatement />
        <Services />
        <FeaturedWork />
        <Booking />
      </main>
      <Footer />
    </div>
  )
}
