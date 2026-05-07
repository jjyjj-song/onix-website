import { useState, useEffect } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Projects', href: '#portfolio' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-xl' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#c55e16] flex items-center justify-center font-bold text-white text-sm relative overflow-hidden rounded">
            <span className="relative z-10">ONIX</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#c55e16] to-[#FFB300] opacity-0 hover:opacity-100 transition-opacity duration-500" />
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

        <a
          href="#contact"
          className="hidden md:inline-flex px-6 py-2.5 bg-[#c55e16] text-white text-sm font-semibold rounded relative overflow-hidden group hover:shadow-lg hover:shadow-[#c55e16]/30 transition-all duration-300"
        >
          <span className="relative z-10 group-hover:text-white transition-colors">Get Quote</span>
          <div className="absolute inset-0 bg-gradient-to-r from-[#c55e16] via-[#FFB300] to-[#c55e16] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 rounded-full bg-white/30 group-hover:w-[300%] group-hover:h-[300%] transition-all duration-700" />
        </a>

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
        <nav className="md:hidden glass border-t border-white/10">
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
