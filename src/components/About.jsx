import { useState, useEffect, useRef } from 'react'

function TagBadge({ text, icon }) {
  const ref = useRef(null)
  const [lightPos, setLightPos] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setLightPos({ x, y })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="px-5 py-3 bg-white/5 text-white text-sm flex items-center gap-2 hover:bg-[#c55e16]/20 transition-colors duration-300 cursor-default relative overflow-hidden border border-white/15"
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 80px at ${lightPos.x}% ${lightPos.y}%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 30%, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-100"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: `inset ${lightPos.x > 50 ? 1 : -1}px ${lightPos.y > 50 ? 1 : -1}px 6px rgba(255,255,255,0.1)`,
        }}
      />
      <span className="text-[#c55e16] relative z-10">{icon}</span>
      <span className="relative z-10">{text}</span>
    </div>
  )
}

export default function About() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 lg:py-32 bg-[#1A1A1A] relative overflow-hidden texture-marble">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <p className="text-[#c55e16] text-sm font-semibold tracking-widest uppercase mb-3">About Us</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Built Different.<br />
              <span className="text-gradient">Built Right.</span>
            </h2>
            <p className="text-white/70 mb-6 leading-relaxed text-lg">
              Founded in 2015, ONIX Construction has grown from a small renovation company
              into a full-service design-build firm serving the Greater Toronto Area.
            </p>
            <p className="text-white/70 mb-8 leading-relaxed">
              We specialize in residential and commercial renovations, new constructions,
              and complete home transformations. Our integrated supply chain means better
              materials at better prices — passed directly to you.
            </p>
            <div className="flex flex-wrap gap-4">
              <TagBadge text="Licensed & Insured" icon="✓" />
              <TagBadge text="Free Consultations" icon="✓" />
              <TagBadge text="Warranty Provided" icon="✓" />
            </div>
          </div>

          <div className={`grid grid-cols-2 gap-5 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            {[
              { value: '10+', label: 'Years Experience', highlight: false },
              { value: '200+', label: 'Projects Completed', highlight: false },
              { value: '100%', label: 'Client Satisfaction', highlight: true },
              { value: '5★', label: 'Google Rating', highlight: true },
            ].map((stat, index) => (
              <StatCard key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StatCard({ stat, index }) {
  const ref = useRef(null)
  const [lightPos, setLightPos] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setLightPos({ x, y })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`p-8 transition-all duration-500 cursor-default relative overflow-hidden border-2 ${
        stat.highlight ? 'bg-[#c55e16]/20 border-[#c55e16]/40' : 'bg-[#222] border-white/10'
      } ${!stat.highlight && index === 1 ? 'mt-8' : ''} ${!stat.highlight && index === 3 ? 'mt-8' : ''}`}
      style={{transitionDelay: `${index * 100}ms`}}
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 250px at ${lightPos.x}% ${lightPos.y}%, rgba(197, 94, 22, 0.25) 0%, rgba(197, 94, 22, 0.1) 30%, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-100"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: `inset ${lightPos.x > 50 ? 3 : -3}px ${lightPos.y > 50 ? 3 : -3}px 18px rgba(197,94,22,0.15), inset ${lightPos.x > 50 ? -2 : 2}px ${lightPos.y > 50 ? -2 : 2}px 10px rgba(197,94,22,0.1)`,
        }}
      />
      <div className={`text-4xl lg:text-5xl font-bold mb-2 ${stat.highlight ? 'text-[#c55e16]' : 'text-white'} relative z-10`}>
        {stat.value}
      </div>
      <div className="text-white/60 text-sm relative z-10">{stat.label}</div>
    </div>
  )
}