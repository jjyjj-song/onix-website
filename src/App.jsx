import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import About from './components/About'
import Partners from './components/Partners'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SplashScreen from './components/SplashScreen'

function App() {
  const [showContent, setShowContent] = useState(false)

  return (
    <>
      {/* Global marble texture layers */}
      <div className="global-marble" />
      <div className="global-marble-veins" />

      {!showContent && (
        <SplashScreen onComplete={() => setShowContent(true)} />
      )}

      <div style={{ opacity: showContent ? 1 : 0, transition: 'opacity 0.5s ease-out' }}>
        <Header />
        <main>
          <Hero />
          <Services />
          <Portfolio />
          <About />
          <Partners />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App