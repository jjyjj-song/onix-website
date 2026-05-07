const projects = [
  {
    title: 'Modern Condo Kitchen',
    category: 'Residential',
    location: 'North York',
    year: '2024',
  },
  {
    title: 'Rustic Restaurant Renovation',
    category: 'Commercial',
    location: 'Downtown Toronto',
    year: '2024',
  },
  {
    title: 'Luxury Master Bathroom',
    category: 'Residential',
    location: 'Markham',
    year: '2023',
  },
  {
    title: 'Office Build-Out',
    category: 'Commercial',
    location: 'Richmond Hill',
    year: '2023',
  },
  {
    title: 'Detached Home Addition',
    category: 'Construction',
    location: 'Scarborough',
    year: '2023',
  },
  {
    title: 'Basement Apartment',
    category: 'Residential',
    location: 'Etobicoke',
    year: '2024',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 lg:py-32 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div>
            <p className="text-[#E63C2F] text-sm font-semibold tracking-widest uppercase mb-3">Our Work</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]">Featured Projects</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {['All', 'Residential', 'Commercial', 'Construction'].map((filter) => (
              <button
                key={filter}
                className={`px-4 py-2 text-sm rounded transition-colors ${
                  filter === 'All'
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-white border border-[#E5E5E5] text-[#1A1A1A] hover:border-[#1A1A1A]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded bg-[#1A1A1A] aspect-[4/3]"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/30 to-transparent opacity-70" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 border border-white/20 rounded flex items-center justify-center">
                  <span className="text-white/30 text-xs">Image</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[#E63C2F] text-xs font-semibold uppercase tracking-wider">{project.category}</span>
                  <span className="text-white/40 text-xs">·</span>
                  <span className="text-white/60 text-xs">{project.year}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{project.title}</h3>
                <p className="text-white/50 text-sm">{project.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#1A1A1A] text-[#1A1A1A] font-semibold rounded hover:bg-[#1A1A1A] hover:text-white transition-colors"
          >
            View All Projects
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
