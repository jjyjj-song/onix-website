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
    <section id="contact" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-[#E63C2F] text-sm font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4">Let's Talk</h2>
          <p className="text-[#1A1A1A]/60 max-w-2xl text-lg">
            Ready to start your project? Tell us about it and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-6">Contact Information</h3>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#E63C2F]/10 flex items-center justify-center rounded flex-shrink-0">
                  <svg className="w-5 h-5 text-[#E63C2F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#1A1A1A]/60">Phone</div>
                  <div className="text-[#1A1A1A] font-medium">(416) 555-0123</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#E63C2F]/10 flex items-center justify-center rounded flex-shrink-0">
                  <svg className="w-5 h-5 text-[#E63C2F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#1A1A1A]/60">Email</div>
                  <div className="text-[#1A1A1A] font-medium">info@onixconstruction.ca</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#E63C2F]/10 flex items-center justify-center rounded flex-shrink-0">
                  <svg className="w-5 h-5 text-[#E63C2F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#1A1A1A]/60">Service Area</div>
                  <div className="text-[#1A1A1A] font-medium">Toronto & Markham, Ontario</div>
                </div>
              </div>
            </div>

            <div className="bg-[#FAFAFA] p-6 rounded-lg border border-[#E5E5E5]">
              <h4 className="text-[#1A1A1A] font-semibold mb-3">Business Hours</h4>
              <div className="text-[#1A1A1A]/70 text-sm space-y-1.5">
                <p className="flex justify-between"><span>Monday - Friday</span><span className="font-medium">8:00 AM - 6:00 PM</span></p>
                <p className="flex justify-between"><span>Saturday</span><span className="font-medium">9:00 AM - 4:00 PM</span></p>
                <p className="flex justify-between"><span>Sunday</span><span className="font-medium">By Appointment</span></p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 bg-[#FAFAFA] p-8 lg:p-10 rounded-lg border border-[#E5E5E5]">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#E63C2F]/10 text-[#E63C2F] flex items-center justify-center rounded-full mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-2xl font-semibold text-[#1A1A1A] mb-2">Message Sent!</h4>
                <p className="text-[#1A1A1A]/60">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3.5 rounded bg-white border border-[#E5E5E5] focus:border-[#E63C2F] focus:ring-1 focus:ring-[#E63C2F] outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3.5 rounded bg-white border border-[#E5E5E5] focus:border-[#E63C2F] focus:ring-1 focus:ring-[#E63C2F] outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded bg-white border border-[#E5E5E5] focus:border-[#E63C2F] focus:ring-1 focus:ring-[#E63C2F] outline-none transition-colors"
                      placeholder="(416) 555-0123"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Project Type</label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded bg-white border border-[#E5E5E5] focus:border-[#E63C2F] focus:ring-1 focus:ring-[#E63C2F] outline-none transition-colors"
                    >
                      <option value="">Select type</option>
                      <option value="residential">Residential Renovation</option>
                      <option value="commercial">Commercial Renovation</option>
                      <option value="construction">New Construction</option>
                      <option value="design">Design Only</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Tell us about your project *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3.5 rounded bg-white border border-[#E5E5E5] focus:border-[#E63C2F] focus:ring-1 focus:ring-[#E63C2F] outline-none transition-colors resize-none"
                    placeholder="Describe your project, location, timeline, and any specific requirements..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#E63C2F] text-white font-semibold rounded hover:bg-[#c73529] transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
