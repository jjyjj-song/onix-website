import { useState, useEffect, useRef, useCallback } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const [lightPos, setLightPos] = useState({ x: 50, y: 50 })

  const handleMouseMove = useCallback((e) => {
    if (!headerRef.current) return
    const rect = headerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setLightPos({ x, y })
  }, [])

  const navItems = [
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#portfolio' },
    { label: 'About', href: '#about' },
    { label: 'Partners', href: '#partners' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <header
      ref={headerRef}
      onMouseMove={handleMouseMove}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 glass"
    >
      {/* Light effect overlay */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: 1,
          background: `radial-gradient(circle 200px at ${lightPos.x}% ${lightPos.y}%,
            rgba(255, 255, 255, 0.08) 0%,
            rgba(255, 255, 255, 0.03) 30%,
            transparent 60%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between relative z-10">
        <a href="#hero" className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#c55e16] flex items-center justify-center font-bold text-white text-sm relative overflow-hidden border-2 border-[#c55e16]/60 shadow-lg shadow-[#c55e16]/30">
            <span className="relative z-10">ONIX</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {navItems.map(item => (
            <a
              key={item.label}
              href={item.href}
              className="text-white/90 hover:text-[#c55e16] transition-colors text-sm font-medium tracking-wide uppercase relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#c55e16] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        <GetQuoteButton />

        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden glass border-t border-white/10 relative z-10">
          {navItems.map(item => (
            <a
              key={item.label}
              href={item.href}
              className="block px-6 py-4 text-white/90 hover:text-[#c55e16] hover:bg-white/5 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="block px-6 py-4 bg-[#c55e16] text-white text-center font-semibold"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get Quote
          </a>
        </nav>
      )}
    </header>
  )
}

function GetQuoteButton() {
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

  return (
    <a
      href="#contact"
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="hidden md:inline-flex px-6 py-2.5 bg-[#c55e16] text-white text-sm font-semibold relative overflow-hidden border-2 border-[#c55e16]/50 transition-all duration-300 shadow-lg shadow-[#c55e16]/40 hover:shadow-xl hover:shadow-[#c55e16]/50 hover:-translate-y-0.5"
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 120px at ${lightPos.x}% ${lightPos.y}%, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.2) 30%, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-100"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: `inset ${lightPos.x > 50 ? 2 : -2}px ${lightPos.y > 50 ? 2 : -2}px 10px rgba(255,255,255,0.15), inset ${lightPos.x > 50 ? -1 : 1}px ${lightPos.y > 50 ? -1 : 1}px 5px rgba(255,255,255,0.1)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 0.6 : 0,
          boxShadow: `0 0 20px rgba(197,94,22,0.3)`,
        }}
      />
      <span className="relative z-10">Get Quote</span>
    </a>
  )
}