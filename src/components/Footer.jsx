import { useState, useRef, useCallback } from 'react'

function SocialButton({ label, path }) {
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
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      href="#"
      className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-[#c55e16] transition-all duration-300 group relative overflow-hidden border border-white/20 hover:border-[#c55e16]/50"
      aria-label={label}
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 80px at ${lightPos.x}% ${lightPos.y}%, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.1) 30%, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-100"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: `inset ${lightPos.x > 50 ? 1 : -1}px ${lightPos.y > 50 ? 1 : -1}px 6px rgba(255,255,255,0.12)`,
        }}
      />
      <svg className="w-5 h-5 text-white/60 group-hover:text-white transition-colors duration-300 relative z-10" fill="currentColor" viewBox="0 0 24 24">
        <path d={path} />
      </svg>
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] relative overflow-hidden texture-marble">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-px bg-gradient-to-r from-transparent via-[#c55e16]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-gradient-to-br from-[#c55e16] to-[#FFB300] flex items-center justify-center font-bold text-white text-sm relative overflow-hidden border-2 border-[#c55e16]/40">
                <span className="relative z-10">ONIX</span>
              </div>
            </div>
            <p className="text-white/50 text-sm max-w-md mb-6 leading-relaxed">
              One-stop renovation and construction solutions in Toronto & Markham.
              From design to completion — built for the 80s & 90s generation.
            </p>
            <div className="flex gap-4">
              {[
                { label: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.568a1.908 1.908 0 100 3.816 1.908 1.908 0 000-3.816z' },
                { label: 'Facebook', path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
                { label: 'Google', path: 'M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.393 0 0 5.387 0 12c0 6.613 5.387 12 12.48 12 3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z' },
              ].map((social) => (
                <SocialButton key={social.label} label={social.label} path={social.path} />
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <nav className="space-y-3">
              {['Projects', 'Services', 'About', 'Contact'].map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-white/50 text-sm hover:text-[#c55e16] hover:translate-x-1 transition-all duration-300"
                  style={{transitionDelay: `${index * 50}ms`}}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Services</h4>
            <nav className="space-y-3">
              {['Space Design', 'Build & Construct', 'Renovation', 'Project Management'].map((item, index) => (
                <a
                  key={item}
                  href="#services"
                  className="block text-white/50 text-sm hover:text-[#c55e16] hover:translate-x-1 transition-all duration-300"
                  style={{transitionDelay: `${index * 50}ms`}}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">
            © 2024 ONIX Construction. All rights reserved.
          </p>
          <p className="text-white/30 text-sm">
            Toronto & Markham, Ontario
          </p>
        </div>
      </div>
    </footer>
  )
}