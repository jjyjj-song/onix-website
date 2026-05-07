import { useState, useEffect, useRef } from 'react'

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

  const parallaxStyle = {
    transform: `translateY(${scrollY * 0.3}px)`
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-[#1A1A1A] overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] via-[#222] to-[#0D0D0D]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#c55e16]/20 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#FFB300]/10 via-transparent to-transparent" />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#c55e16]/10 blur-3xl animate-pulse" style={parallaxStyle} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#FFB300]/10 blur-3xl animate-pulse" style={{animationDelay: '1s', ...parallaxStyle}} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32" ref={heroRef}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div style={{transform: `translateY(${scrollY * 0.1}px)`, opacity: 1 - scrollY * 0.002}}>
            <p className="text-[#c55e16] text-sm font-semibold tracking-widest uppercase mb-4 relative">
              <span className="absolute -left-4 top-1/2 w-3 h-3 bg-[#c55e16] rounded-full" />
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
              <a
                href="#contact"
                className="px-8 py-4 bg-[#c55e16] text-white font-semibold rounded relative overflow-hidden group hover:shadow-xl hover:shadow-[#c55e16]/40 transition-all duration-300"
              >
                <span className="relative z-10">Start Your Project</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#c55e16] via-[#FFB300] to-[#c55e16] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 rounded-full bg-white/20 group-hover:w-[300%] group-hover:h-[300%] transition-all duration-700" />
              </a>
              <a
                href="#portfolio"
                className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded hover:border-[#c55e16] hover:text-[#c55e16] hover:bg-white/5 transition-all duration-300 group"
              >
                View Projects
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>

          {/* Image Carousel */}
          <div className="hidden lg:block" style={{transform: `translateY(${scrollY * 0.15}px)`}}>
            <div className="relative rounded-xl overflow-hidden shadow-2xl shadow-black/50">
              <div className="carousel aspect-[4/3] bg-[#222]">
                <div
                  className="carousel-track h-full"
                  style={{transform: `translateX(-${currentSlide * 100}%)`}}
                >
                  {slides.map((slide, index) => (
                    <div key={index} className="carousel-slide h-full">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] to-[#222] flex items-center justify-center">
                        <div className="w-32 h-32 border-2 border-[#c55e16]/30 rounded-xl flex items-center justify-center">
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

              {/* Carousel Navigation */}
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

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <div
            className="w-1.5 h-1.5 bg-[#c55e16] rounded-full"
            style={{
              animation: 'bounce 2s infinite',
              transform: `translateY(${scrollY * 0.1 % 20}px)`
            }}
          />
        </div>
      </div>
    </section>
  )
}
