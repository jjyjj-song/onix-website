import { useState, useRef, useCallback, useEffect } from 'react'

const partners = [
  {
    name: 'Bosch',
    category: 'Power Tools',
    description: 'Premium power tools and construction equipment manufacturer with global recognition for quality and innovation.',
    logo: null,
  },
  {
    name: 'Home Depot',
    category: 'Building Materials',
    description: 'North America\'s largest home improvement retailer offering a wide range of construction materials and tools.',
    logo: null,
  },
  {
    name: 'Delta Faucet',
    category: 'Plumbing',
    description: 'Leading manufacturer of kitchen and bathroom faucets, showers, and related plumbing fixtures.',
    logo: null,
  },
  {
    name: 'Sherwin-Williams',
    category: 'Paints & Coatings',
    description: 'Industry-leading paint and coating solutions for residential and commercial projects.',
    logo: null,
  },
  {
    name: 'LG Hausys',
    category: 'Surface Materials',
    description: 'Premium surfaces including Hi-Macs solid surface and natural stone products for modern interiors.',
    logo: null,
  },
  {
    name: 'Panasonic',
    category: 'Home Electronics',
    description: 'Advanced home appliances and electronics for modern living spaces.',
    logo: null,
  },
]

function PartnerCard({ partner, index }) {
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
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-white border-2 border-[#E5E5E5] hover:border-[#c55e16] transition-all duration-500 p-6 relative overflow-hidden group h-full"
      style={{
        boxShadow: isHovered
          ? `inset 0 0 0 2px rgba(197, 94, 22, 0.3), 0 0 25px rgba(197, 94, 22, 0.15)`
          : 'none',
        transition: 'box-shadow 0.15s ease-out, border-color 0.3s ease'
      }}
    >
      {/* Light glow effect */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 400px at ${lightPos.x}% ${lightPos.y}%, rgba(197, 94, 22, 0.18) 0%, rgba(197, 94, 22, 0.06) 30%, transparent 60%)`,
        }}
      />
      {/* Border glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-100"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: `inset ${lightPos.x > 50 ? 3 : -3}px ${lightPos.y > 50 ? 3 : -3}px 18px rgba(197,94,22,0.12), inset ${lightPos.x > 50 ? -2 : 2}px ${lightPos.y > 50 ? -2 : 2}px 10px rgba(197,94,22,0.08)`,
        }}
      />

      <div className="relative z-10">
        {/* Logo and Name in one row */}
        <div className="flex items-center gap-4 mb-4">
          {/* Logo placeholder */}
          <div className="w-12 h-12 flex-shrink-0 border border-dashed border-[#E5E5E5] rounded flex items-center justify-center bg-[#FAFAFA]">
            <span className="text-[#1A1A1A]/30 text-xs">Logo</span>
          </div>
          {/* Name and category */}
          <div>
            <h3 className="text-lg font-bold text-[#1A1A1A] group-hover:text-[#c55e16] transition-colors duration-300">{partner.name}</h3>
            <p className="text-[#c55e16] text-xs font-semibold uppercase tracking-wider">{partner.category}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-[#1A1A1A]/60 text-sm leading-relaxed mb-4">{partner.description}</p>

        {/* Image placeholder */}
        <div className="w-full h-24 border border-dashed border-[#E5E5E5] rounded flex items-center justify-center bg-[#FAFAFA]">
          <span className="text-[#1A1A1A]/30 text-xs">Partner Image</span>
        </div>
      </div>
    </div>
  )
}

export default function Partners() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="partners" ref={sectionRef} className="py-24 lg:py-32 bg-[#FAFAFA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-[#c55e16] text-sm font-semibold tracking-widest uppercase mb-3">Trusted By</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4">Our Partners</h2>
          <p className="text-[#1A1A1A]/60 max-w-2xl mx-auto text-lg">
            We work with industry-leading brands to deliver exceptional results for our clients
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className="transition-all duration-700 h-full"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: `${index * 100}ms`
              }}
            >
              <PartnerCard partner={partner} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}