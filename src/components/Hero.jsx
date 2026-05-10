import { useState, useEffect, useRef, useCallback } from 'react'

const slides = [
  {
    title: 'Modern Kitchen Renovation',
    category: 'Residential',
    location: 'North York, Toronto'
  },
  {
    title: 'Luxury Bathroom Remodel',
    category: 'Residential',
    location: 'Markham, Ontario'
  },
  {
    title: 'Commercial Office Build-Out',
    category: 'Commercial',
    location: 'Downtown Toronto'
  }
]

function LightButton({ children, variant = 'primary', className = '', ...props }) {
  const ref = useRef(null)
  const [lightPos, setLightPos] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setLightPos({ x, y })
  }, [])

  const baseStyles = variant === 'primary'
    ? 'bg-[#c55e16] text-white border-2 border-[#c55e16] shadow-lg shadow-[#c55e16]/40 hover:shadow-xl hover:shadow-[#c55e16]/50 hover:-translate-y-1'
    : 'bg-transparent text-white border-2 border-white/40 hover:border-white/60'

  return (
    <a
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`px-8 py-4 font-semibold relative overflow-hidden transition-all duration-300 ${baseStyles} ${className}`}
      {...props}
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 150px at ${lightPos.x}% ${lightPos.y}%, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.2) 30%, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-100"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: `inset ${lightPos.x > 50 ? 2 : -2}px ${lightPos.y > 50 ? 2 : -2}px 12px rgba(255,255,255,0.18), inset ${lightPos.x > 50 ? -1 : 1}px ${lightPos.y > 50 ? -1 : 1}px 6px rgba(255,255,255,0.12)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 0.6 : 0,
          boxShadow: `0 0 25px rgba(197,94,22,0.25)`,
        }}
      />
      <span className="relative z-10">{children}</span>
    </a>
  )
}

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-[#1A1A1A] overflow-hidden texture-marble">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] via-[#222] to-[#0D0D0D]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32" ref={heroRef}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div style={{transform: `translateY(${scrollY * 0.1}px)`, opacity: 1 - scrollY * 0.002}}>
            <p className="text-[#c55e16] text-sm font-semibold tracking-widest uppercase mb-4 relative">
              <span className="absolute -left-4 top-1/2 w-3 h-3 bg-[#c55e16]" />
              Toronto & Markham
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Design.<br />
              Build.<br />
              <span className="text-gradient">Deliver.</span>
            </h1>
            <p className="text-lg text-white/70 mb-10 max-w-lg leading-relaxed">
              One-stop renovation & construction solutions for residential and commercial spaces.
              From design to completion — built for the 80s & 90s generation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <LightButton href="#contact" variant="primary">
                Start Your Project
              </LightButton>
              <LightButton href="#portfolio" variant="secondary">
                View Projects →
              </LightButton>
            </div>
          </div>

          <div className="hidden lg:block" style={{transform: `translateY(${scrollY * 0.15}px)`}}>
            <div className="relative overflow-hidden border-2 border-white/10">
              <div className="carousel aspect-[4/3] bg-[#222]">
                <div
                  className="carousel-track h-full"
                  style={{transform: `translateX(-${currentSlide * 100}%)`}}
                >
                  {slides.map((slide, index) => (
                    <div key={index} className="carousel-slide h-full">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] to-[#222] flex items-center justify-center">
                        <div className="w-32 h-32 border-2 border-[#c55e16]/30 flex items-center justify-center">
                          <span className="text-[#c55e16]/40 text-sm">Project Image</span>
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                        <span className="text-[#c55e16] text-xs font-semibold uppercase tracking-wider">{slide.category}</span>
                        <h3 className="text-xl font-semibold text-white mt-1">{slide.title}</h3>
                        <p className="text-white/60 text-sm">{slide.location}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="carousel-nav">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`carousel-dot ${currentSlide === index ? 'active' : ''}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
        <div className="flex items-center justify-center animate-bounce">
          <svg className="w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}