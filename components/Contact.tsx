"use client"

import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { name, email, phone, company, message } = formData
    const subject = encodeURIComponent(`Website enquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company}\n\nMessage:\n${message}`,
    )
    window.location.href = `mailto:oli@omnisideai.com?subject=${subject}&body=${body}`
  }

  const inputClass =
    "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#396594] focus:border-transparent transition bg-white"

  const labelClass = "block text-sm font-medium text-gray-700 mb-1.5"

  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section headline */}
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4 text-center">
          Let&apos;s talk.
        </h2>
        <p className="text-base text-gray-600 mb-16 text-center">
          Book a free discovery call or send us a message.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left card — Dark */}
          <div className="rounded-3xl p-7 flex flex-col gap-6" style={{ backgroundColor: "#396594" }}>
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Book a discovery call
            </h3>
            <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
              30 minutes. We&apos;ll map your customer database and show you exactly what&apos;s
              possible.
            </p>
            <div className="rounded-2xl overflow-hidden" style={{ minHeight: 350 }}>
              <iframe
                src="https://calendly.com/oli-omnisideai/30min?embed_domain=omnisideai.com&embed_type=Inline&hide_landing_page_details=1&hide_gdpr_banner=1&background_color=111111&text_color=ffffff&primary_color=2563eb"
                width="100%"
                height="350"
                frameBorder="0"
                title="Book a discovery call"
              />
            </div>
          </div>

          {/* Right card — White */}
          <div className="rounded-3xl p-7 flex flex-col gap-6" style={{ backgroundColor: "#ffffff" }}>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              Send a message
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className={labelClass}>Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className={labelClass}>Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+64 21 000 0000"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="company" className={labelClass}>Company</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className={labelClass}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your business and what you're looking to achieve..."
                  className={`${inputClass} resize-none`}
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl px-6 py-3.5 text-base font-semibold text-white transition-colors hover:opacity-90"
                style={{ backgroundColor: "#396594" }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
