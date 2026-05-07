import { useState, useEffect, useRef } from 'react'

export default function About() {
  const [visible, setVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 lg:py-32 bg-[#1A1A1A] relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div
          className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c55e16] to-transparent opacity-30"
          style={{transform: `translateX(${scrollY * 0.1}px)`}}
        />
        <div
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#c55e16]/10 blur-3xl"
          style={{transform: `translate(${scrollY * 0.05}px, ${-scrollY * 0.05}px)`}}
        />
      </div>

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
              {[
                { text: 'Licensed & Insured', icon: '✓' },
                { text: 'Free Consultations', icon: '✓' },
                { text: 'Warranty Provided', icon: '✓' }
              ].map((item) => (
                <div
                  key={item.text}
                  className="px-5 py-3 bg-white/5 glass rounded-lg text-white text-sm flex items-center gap-2 hover:bg-[#c55e16]/20 transition-colors duration-300 cursor-default"
                >
                  <span className="text-[#c55e16]">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          <div className={`grid grid-cols-2 gap-5 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            {[
              { value: '10+', label: 'Years Experience', highlight: false },
              { value: '200+', label: 'Projects Completed', highlight: false },
              { value: '100%', label: 'Client Satisfaction', highlight: true },
              { value: '5★', label: 'Google Rating', highlight: true },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className={`p-8 rounded-xl border border-white/5 transition-all duration-500 hover:border-[#c55e16]/30 hover:shadow-xl hover:shadow-[#c55e16]/10 cursor-default ${
                  stat.highlight ? 'bg-[#c55e16]/20' : 'bg-[#222]'
                } ${!stat.highlight && index === 1 ? 'mt-8' : ''} ${!stat.highlight && index === 3 ? 'mt-8' : ''}`}
                style={{transitionDelay: `${index * 100}ms`}}
              >
                <div className={`text-4xl lg:text-5xl font-bold mb-2 ${stat.highlight ? 'text-[#c55e16]' : 'text-white'}`}>
                  {stat.value}
                </div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
