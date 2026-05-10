import { useState, useEffect, useRef, useCallback } from 'react'

const services = [
  {
    title: 'Space Design',
    description: 'Creative interior design with 3D visualization. We transform your vision into detailed plans you can see before construction begins.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
  },
  {
    title: 'Build & Construct',
    description: 'Expert construction services for residential and commercial projects. Quality craftsmanship with transparent project management.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: 'Renovation',
    description: 'Complete home and commercial space renovation. Kitchens, bathrooms, basements, and whole-property transformations.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    title: 'Project Management',
    description: 'End-to-end project oversight from permits to final handover. We handle the complexity so you can focus on your life.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
]

function ServiceCard({ service }) {
  const ref = useRef(null)
  const [lightPos, setLightPos] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setLightPos({ x, y })
  }, [])

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`p-8 bg-white border-2 border-[#E5E5E5] hover:border-[#c55e16] transition-all duration-500 card-hover reveal ${visible ? 'visible' : ''} relative overflow-hidden h-full`}
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 300px at ${lightPos.x}% ${lightPos.y}%, rgba(197, 94, 22, 0.18) 0%, rgba(197, 94, 22, 0.08) 30%, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-100"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: `inset ${lightPos.x > 50 ? 3 : -3}px ${lightPos.y > 50 ? 3 : -3}px 20px rgba(197,94,22,0.15), inset ${lightPos.x > 50 ? -2 : 2}px ${lightPos.y > 50 ? -2 : 2}px 12px rgba(197,94,22,0.1)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 0.6 : 0,
          boxShadow: `0 0 40px rgba(197,94,22,0.15)`,
        }}
      />

      <div className="relative z-10">
        <div className="w-14 h-14 bg-gradient-to-br from-[#c55e16] to-[#FFB300] text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300 border-2 border-[#c55e16]/40">
          {service.icon}
        </div>
        <h3 className="text-xl font-semibold text-[#1A1A1A] mb-3">{service.title}</h3>
        <p className="text-[#1A1A1A]/60 text-sm leading-relaxed">{service.description}</p>
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white relative overflow-hidden texture-wall">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#c55e16]/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 reveal visible">
          <p className="text-[#c55e16] text-sm font-semibold tracking-widest uppercase mb-3">What We Do</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4">Our Services</h2>
          <p className="text-[#1A1A1A]/60 max-w-2xl text-lg">
            Full-service renovation and construction — from initial concept to final delivery
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 h-full">
          {services.map((service, index) => (
            <div key={service.title} className="h-full">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}