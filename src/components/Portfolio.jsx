import { useState, useRef, useCallback, useEffect } from 'react'

const projects = [
  { title: 'Modern Condo Kitchen', category: 'Residential', location: 'North York', year: '2024' },
  { title: 'Rustic Restaurant Renovation', category: 'Commercial', location: 'Downtown Toronto', year: '2024' },
  { title: 'Luxury Master Bathroom', category: 'Residential', location: 'Markham', year: '2023' },
  { title: 'Office Build-Out', category: 'Commercial', location: 'Richmond Hill', year: '2023' },
  { title: 'Detached Home Addition', category: 'Construction', location: 'Scarborough', year: '2023' },
  { title: 'Basement Apartment', category: 'Residential', location: 'Etobicoke', year: '2024' },
]

function FilterButton({ children, active, onClick }) {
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
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className={`px-5 py-2.5 text-sm relative overflow-hidden transition-all duration-300 border-2 ${
        active
          ? 'bg-[#c55e16] text-white border-[#c55e16]'
          : 'bg-white border-[#E5E5E5] text-[#1A1A1A] hover:border-[#c55e16]'
      }`}
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 100px at ${lightPos.x}% ${lightPos.y}%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.15) 30%, transparent 60%)`,
        }}
      />
      {active && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: `inset 0 0 20px rgba(255,255,255,0.2)`,
          }}
        />
      )}
      {children}
    </button>
  )
}

function ViewAllButton() {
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
      href="#contact"
      className="inline-flex items-center gap-3 px-8 py-4 border-2 border-[#1A1A1A] text-[#1A1A1A] font-semibold hover:border-[#c55e16] hover:text-[#c55e16] transition-all duration-300 group relative overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 120px at ${lightPos.x}% ${lightPos.y}%, rgba(197, 94, 22, 0.25) 0%, rgba(197, 94, 22, 0.12) 30%, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-100"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: `inset ${lightPos.x > 50 ? 2 : -2}px ${lightPos.y > 50 ? 2 : -2}px 12px rgba(197,94,22,0.15), inset ${lightPos.x > 50 ? -1 : 1}px ${lightPos.y > 50 ? -1 : 1}px 6px rgba(197,94,22,0.1)`,
        }}
      />
      <span className="relative z-10">View All Projects</span>
      <svg className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </a>
  )
}

function ProjectCard({ project, index }) {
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
      className="group relative overflow-hidden bg-[#1A1A1A] aspect-[4/3] cursor-pointer transition-all duration-500 border-2 border-[#E5E5E5]/30 hover:border-[#c55e16] h-full"
    >
      {/* Light effect - replaces the old gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-5"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 400px at ${lightPos.x}% ${lightPos.y}%, rgba(197, 94, 22, 0.25) 0%, rgba(197, 94, 22, 0.1) 30%, transparent 60%)`,
        }}
      />
      {/* Border glow effect */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-100 z-5"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: `inset ${lightPos.x > 50 ? 4 : -4}px ${lightPos.y > 50 ? 4 : -4}px 25px rgba(197,94,22,0.18), inset ${lightPos.x > 50 ? -2 : 2}px ${lightPos.y > 50 ? -2 : 2}px 12px rgba(197,94,22,0.1)`,
        }}
      />
      {/* Outer glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-5"
        style={{
          opacity: isHovered ? 0.5 : 0,
          boxShadow: `0 0 50px rgba(197,94,22,0.2)`,
        }}
      />

      {/* Placeholder image area */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-24 h-24 border-2 border-[#c55e16]/30 flex items-center justify-center group-hover:border-[#c55e16]/60 group-hover:scale-110 transition-all duration-500">
          <span className="text-[#c55e16]/30 text-xs group-hover:text-[#c55e16]/60 transition-colors duration-300">Image</span>
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 transform group-hover:-translate-y-2 transition-transform duration-300 z-10">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[#c55e16] text-xs font-semibold uppercase tracking-wider">{project.category}</span>
          <span className="text-white/40 text-xs">·</span>
          <span className="text-white/60 text-xs">{project.year}</span>
        </div>
        <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-[#FFB300] transition-colors duration-300">{project.title}</h3>
        <p className="text-white/50 text-sm">{project.location}</p>
      </div>

      {/* Border highlight */}
      <div
        className="absolute inset-0 border-2 border-transparent transition-all duration-300 pointer-events-none z-10"
        style={{
          borderColor: isHovered ? 'rgba(197,94,22,0.5)' : 'transparent',
          boxShadow: isHovered ? `inset 0 0 15px rgba(197,94,22,0.1)` : 'none',
        }}
      />
    </div>
  )
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All')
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

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="portfolio" ref={sectionRef} className="py-24 lg:py-32 bg-[#FAFAFA] relative overflow-hidden texture-wall">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#c55e16]/5 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <p className="text-[#c55e16] text-sm font-semibold tracking-widest uppercase mb-3">Our Work</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]">Featured Projects</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {['All', 'Residential', 'Commercial', 'Construction'].map((filter) => (
              <FilterButton
                key={filter}
                active={filter === activeFilter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </FilterButton>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.title}
              className="transition-all duration-700 h-full"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: `${index * 100}ms`
              }}
            >
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <ViewAllButton />
        </div>
      </div>
    </section>
  )
}