import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#c55e16]/5 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <p className="text-[#c55e16] text-sm font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4">Let's Talk</h2>
          <p className="text-[#1A1A1A]/60 max-w-2xl text-lg">
            Ready to start your project? Tell us about it and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-6">Contact Information</h3>

            <div className="space-y-6 mb-10">
              {[
                { icon: 'phone', label: 'Phone', value: '(416) 555-0123' },
                { icon: 'email', label: 'Email', value: 'info@onixconstruction.ca' },
                { icon: 'location', label: 'Service Area', value: 'Toronto & Markham, Ontario' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-[#c55e16]/10 flex items-center justify-center rounded-lg flex-shrink-0 group-hover:bg-[#c55e16] group-hover:shadow-lg group-hover:shadow-[#c55e16]/20 transition-all duration-300">
                    {item.icon === 'phone' && (
                      <svg className="w-5 h-5 text-[#c55e16] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    )}
                    {item.icon === 'email' && (
                      <svg className="w-5 h-5 text-[#c55e16] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    )}
                    {item.icon === 'location' && (
                      <svg className="w-5 h-5 text-[#c55e16] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <div className="text-sm text-[#1A1A1A]/60">{item.label}</div>
                    <div className="text-[#1A1A1A] font-medium group-hover:text-[#c55e16] transition-colors duration-300">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#FAFAFA] to-white p-6 rounded-xl border border-[#E5E5E5]">
              <h4 className="text-[#1A1A1A] font-semibold mb-3">Business Hours</h4>
              <div className="text-[#1A1A1A]/70 text-sm space-y-1.5">
                <p className="flex justify-between"><span>Monday - Friday</span><span className="font-medium text-[#c55e16]">8:00 AM - 6:00 PM</span></p>
                <p className="flex justify-between"><span>Saturday</span><span className="font-medium">9:00 AM - 4:00 PM</span></p>
                <p className="flex justify-between"><span>Sunday</span><span className="font-medium">By Appointment</span></p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 glass-light p-8 lg:p-10 rounded-2xl border border-[#E5E5E5]">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-[#c55e16]/10 text-[#c55e16] flex items-center justify-center rounded-full mx-auto mb-4 relative">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div className="absolute inset-0 rounded-full border-2 border-[#c55e16]/30 animate-ping" />
                </div>
                <h4 className="text-2xl font-semibold text-[#1A1A1A] mb-2">Message Sent!</h4>
                <p className="text-[#1A1A1A]/60">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 rounded-xl bg-white border-2 border-[#E5E5E5] focus:border-[#c55e16] focus:ring-4 focus:ring-[#c55e16]/10 outline-none transition-all duration-300 peer"
                      placeholder=" "
                    />
                    <label className="absolute left-4 top-4 text-[#1A1A1A]/40 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-focus:top-1 peer-focus:text-xs peer-focus:text-[#c55e16] peer-focus:font-medium peer-[:not(:placeholder-shown)]+top-1 peer-[:not(:placeholder-shown)]+text-xs peer-[:not(:placeholder-shown)]+font-medium">
                      Name *
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 rounded-xl bg-white border-2 border-[#E5E5E5] focus:border-[#c55e16] focus:ring-4 focus:ring-[#c55e16]/10 outline-none transition-all duration-300 peer"
                      placeholder=" "
                    />
                    <label className="absolute left-4 top-4 text-[#1A1A1A]/40 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-focus:top-1 peer-focus:text-xs peer-focus:text-[#c55e16] peer-focus:font-medium peer-[:not(:placeholder-shown)]+top-1 peer-[:not(:placeholder-shown)]+text-xs peer-[:not(:placeholder-shown)]+font-medium">
                      Email *
                    </label>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-4 rounded-xl bg-white border-2 border-[#E5E5E5] focus:border-[#c55e16] focus:ring-4 focus:ring-[#c55e16]/10 outline-none transition-all duration-300 peer"
                      placeholder=" "
                    />
                    <label className="absolute left-4 top-4 text-[#1A1A1A]/40 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-focus:top-1 peer-focus:text-xs peer-focus:text-[#c55e16] peer-focus:font-medium peer-[:not(:placeholder-shown)]+top-1 peer-[:not(:placeholder-shown)]+text-xs peer-[:not(:placeholder-shown)]+font-medium">
                      Phone
                    </label>
                  </div>
                  <div className="relative">
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-4 rounded-xl bg-white border-2 border-[#E5E5E5] focus:border-[#c55e16] focus:ring-4 focus:ring-[#c55e16]/10 outline-none transition-all duration-300 appearance-none cursor-pointer"
                    >
                      <option value="">Select type</option>
                      <option value="residential">Residential Renovation</option>
                      <option value="commercial">Commercial Renovation</option>
                      <option value="construction">New Construction</option>
                      <option value="design">Design Only</option>
                      <option value="other">Other</option>
                    </select>
                    <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1A1A1A]/40 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-4 rounded-xl bg-white border-2 border-[#E5E5E5] focus:border-[#c55e16] focus:ring-4 focus:ring-[#c55e16]/10 outline-none transition-all duration-300 resize-none peer"
                    placeholder=" "
                  />
                  <label className="absolute left-4 top-4 text-[#1A1A1A]/40 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-focus:top-1 peer-focus:text-xs peer-focus:text-[#c55e16] peer-focus:font-medium peer-[:not(:placeholder-shown)]+top-1 peer-[:not(:placeholder-shown)]+text-xs peer-[:not(:placeholder-shown)]+font-medium">
                    Tell us about your project *
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#c55e16] text-white font-semibold rounded-xl hover:bg-[#b5520f] hover:shadow-xl hover:shadow-[#c55e16]/30 transition-all duration-300 relative overflow-hidden group"
                >
                  <span className="relative z-10">Send Message</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#c55e16] via-[#FFB300] to-[#c55e16] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 rounded-full bg-white/20 group-hover:w-[300%] group-hover:h-[300%] transition-all duration-700" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
