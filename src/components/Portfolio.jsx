import { useState, useEffect, useRef } from 'react'

const projects = [
  { title: 'Modern Condo Kitchen', category: 'Residential', location: 'North York', year: '2024' },
  { title: 'Rustic Restaurant Renovation', category: 'Commercial', location: 'Downtown Toronto', year: '2024' },
  { title: 'Luxury Master Bathroom', category: 'Residential', location: 'Markham', year: '2023' },
  { title: 'Office Build-Out', category: 'Commercial', location: 'Richmond Hill', year: '2023' },
  { title: 'Detached Home Addition', category: 'Construction', location: 'Scarborough', year: '2023' },
  { title: 'Basement Apartment', category: 'Residential', location: 'Etobicoke', year: '2024' },
]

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
    <section id="portfolio" ref={sectionRef} className="py-24 lg:py-32 bg-[#FAFAFA] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#c55e16]/5 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <p className="text-[#c55e16] text-sm font-semibold tracking-widest uppercase mb-3">Our Work</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]">Featured Projects</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {['All', 'Residential', 'Commercial', 'Construction'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 text-sm rounded-full transition-all duration-300 ${
                  filter === activeFilter
                    ? 'bg-[#c55e16] text-white shadow-lg shadow-[#c55e16]/20'
                    : 'bg-white border border-[#E5E5E5] text-[#1A1A1A] hover:border-[#c55e16] hover:text-[#c55e16]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative overflow-hidden rounded-xl bg-[#1A1A1A] aspect-[4/3] cursor-pointer transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{transitionDelay: `${index * 100}ms`}}
            >
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/30 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-300" />

              {/* Placeholder image area */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 border-2 border-[#c55e16]/20 rounded-xl flex items-center justify-center group-hover:border-[#c55e16]/50 group-hover:scale-110 transition-all duration-500">
                  <span className="text-[#c55e16]/30 text-xs group-hover:text-[#c55e16]/50 transition-colors duration-300">Image</span>
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-[#c55e16]/30 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[#c55e16] text-xs font-semibold uppercase tracking-wider">{project.category}</span>
                  <span className="text-white/40 text-xs">·</span>
                  <span className="text-white/60 text-xs">{project.year}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-[#FFB300] transition-colors duration-300">{project.title}</h3>
                <p className="text-white/50 text-sm">{project.location}</p>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-[#c55e16]/50 transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-[#1A1A1A] text-[#1A1A1A] font-semibold rounded-full hover:bg-[#c55e16] hover:border-[#c55e16] hover:text-white hover:shadow-xl hover:shadow-[#c55e16]/20 transition-all duration-300 group"
          >
            View All Projects
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
