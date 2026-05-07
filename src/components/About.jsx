export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <p className="text-[#E63C2F] text-sm font-semibold tracking-widest uppercase mb-3">About Us</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Built Different.<br />
              <span className="text-[#E63C2F]">Built Right.</span>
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
              <div className="px-5 py-3 bg-[#222] border border-white/10 rounded text-white text-sm">
                Licensed & Insured
              </div>
              <div className="px-5 py-3 bg-[#222] border border-white/10 rounded text-white text-sm">
                Free Consultations
              </div>
              <div className="px-5 py-3 bg-[#222] border border-white/10 rounded text-white text-sm">
                Warranty Provided
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="bg-[#222] p-8 rounded border border-white/5">
              <div className="text-4xl lg:text-5xl font-bold text-[#E63C2F] mb-2">10+</div>
              <div className="text-white/60 text-sm">Years Experience</div>
            </div>
            <div className="bg-[#222] p-8 rounded border border-white/5 mt-8">
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2">200+</div>
              <div className="text-white/60 text-sm">Projects Completed</div>
            </div>
            <div className="bg-[#222] p-8 rounded border border-white/5">
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2">100%</div>
              <div className="text-white/60 text-sm">Client Satisfaction</div>
            </div>
            <div className="bg-[#E63C2F] p-8 rounded">
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2">5★</div>
              <div className="text-white/80 text-sm">Google Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
