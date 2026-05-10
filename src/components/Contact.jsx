export default function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-white relative overflow-hidden texture-wall">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#c55e16]/5 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <p className="text-[#c55e16] text-sm font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4">Let's Talk</h2>
          <p className="text-[#1A1A1A]/60 max-w-2xl text-lg">
            Ready to start your project? Reach out to us directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-8">Contact Us</h3>

            <div className="space-y-8">
              {/* Phone */}
              <div className="flex items-center gap-5 group">
                <div className="w-16 h-16 flex items-center justify-center flex-shrink-0 border-2 border-[#c55e16] group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-[#c55e16]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#1A1A1A]/60 mb-1">Phone</div>
                  <div className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] group-hover:text-[#c55e16] transition-colors duration-300">(416) 555-0123</div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-5 group">
                <div className="w-16 h-16 flex items-center justify-center flex-shrink-0 border-2 border-[#1A1A1A] group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-[#1A1A1A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#1A1A1A]/60 mb-1">Email</div>
                  <div className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] group-hover:text-[#c55e16] transition-colors duration-300">info@onixconstruction.ca</div>
                </div>
              </div>

              {/* TikTok */}
              <div className="flex items-center gap-5 group">
                <div className="w-16 h-16 flex items-center justify-center flex-shrink-0 border-2 border-black group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46 6.3 6.3 0 001.88-4.51V8.73a8.2 8.2 0 004.83 1.37V6.84a4.83 4.83 0 01-1.17-.15z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#1A1A1A]/60 mb-1">TikTok</div>
                  <div className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] group-hover:text-[#c55e16] transition-colors duration-300">@onixconstruction</div>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-center gap-5 group">
                <div className="w-16 h-16 flex items-center justify-center flex-shrink-0 border-2 border-[#E1306C] group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-[#E1306C]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.568a1.908 1.908 0 100 3.816 1.908 1.908 0 000-3.816z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#1A1A1A]/60 mb-1">Instagram</div>
                  <div className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] group-hover:text-[#c55e16] transition-colors duration-300">@onixconstruction</div>
                </div>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-8">Business Hours</h3>

            <div className="bg-gradient-to-br from-[#FAFAFA] to-white p-8 lg:p-10 border border-[#E5E5E5]">
              <div className="space-y-4">
                <div className="flex justify-between items-center py-4 border-b border-[#E5E5E5]">
                  <span className="text-[#1A1A1A] font-medium text-lg">Monday - Friday</span>
                  <span className="text-[#c55e16] font-bold text-xl">8:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-[#E5E5E5]">
                  <span className="text-[#1A1A1A] font-medium text-lg">Saturday</span>
                  <span className="text-[#1A1A1A]/60 font-medium text-lg">By Appointment</span>
                </div>
                <div className="flex justify-between items-center py-4">
                  <span className="text-[#1A1A1A] font-medium text-lg">Sunday</span>
                  <span className="text-[#1A1A1A]/60 font-medium text-lg">By Appointment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}