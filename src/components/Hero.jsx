export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-[#1A1A1A]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] via-[#222] to-[#0D0D0D]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#E63C2F] text-sm font-semibold tracking-widest uppercase mb-4">
              Toronto & Markham
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Design.<br />
              Build.<br />
              <span className="text-[#E63C2F]">Deliver.</span>
            </h1>
            <p className="text-lg text-white/70 mb-10 max-w-lg leading-relaxed">
              One-stop renovation & construction solutions for residential and commercial spaces.
              From design to completion — built for the 80s & 90s generation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-[#E63C2F] text-white font-semibold rounded hover:bg-[#c73529] transition-colors text-center"
              >
                Start Your Project
              </a>
              <a
                href="#portfolio"
                className="px-8 py-4 border border-white/30 text-white font-semibold rounded hover:border-white hover:text-white transition-colors text-center"
              >
                View Projects
              </a>
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-[#222] border border-white/10 rounded p-6">
                <div className="text-3xl font-bold text-[#E63C2F] mb-1">2015</div>
                <div className="text-white/60 text-sm">Founded</div>
              </div>
              <div className="bg-[#222] border border-white/10 rounded p-6">
                <div className="text-3xl font-bold text-white mb-1">200+</div>
                <div className="text-white/60 text-sm">Projects</div>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-[#222] border border-white/10 rounded p-6">
                <div className="text-3xl font-bold text-white mb-1">100%</div>
                <div className="text-white/60 text-sm">Satisfaction</div>
              </div>
              <div className="bg-[#E63C2F] rounded p-6">
                <div className="text-3xl font-bold text-white mb-1">5★</div>
                <div className="text-white/80 text-sm">Google Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
