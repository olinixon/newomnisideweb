export default function HowItWorks() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section headline */}
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4 text-center">
          How it <span style={{ color: "#396594" }}>works.</span>
        </h2>
        <p className="text-base text-gray-500 mb-16 text-center">
          A done-for-you system. You pay per result.
        </p>

        {/* Step cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Card 1 — Blue */}
          <div className="rounded-3xl p-7 flex flex-col gap-6" style={{ backgroundColor: "#396594" }}>
            <div className="text-5xl font-bold text-white/50">01</div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                We build your system
              </h3>
              <p className="text-base text-white/90 leading-relaxed">
                Custom AI voice agent + email sequences. Set up in 7–14 days.
              </p>
            </div>
          </div>

          {/* Card 2 — White */}
          <div className="rounded-3xl p-7 flex flex-col gap-6" style={{ backgroundColor: "#ffffff" }}>
            <div className="text-5xl font-bold text-gray-300">02</div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                We reach your customers
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Automated calls and emails to your past customer database. Qualifies interest, books jobs.
              </p>
            </div>
          </div>

          {/* Card 3 — Dark */}
          <div className="rounded-3xl p-7 flex flex-col gap-6" style={{ backgroundColor: "#1a3050" }}>
            <div className="text-5xl font-bold text-white/20">03</div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                You pay per result
              </h3>
              <p className="text-base text-white/70 leading-relaxed">
                Commission per booked job only. Nothing upfront. Nothing if it doesn&apos;t work.
              </p>
            </div>
          </div>
        </div>

        {/* Callout card */}
        <div className="rounded-3xl p-7 flex flex-col items-center text-center" style={{ backgroundColor: "#ffffff" }}>
          <p className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            First 100 contacts free.
          </p>
          <p className="text-base text-gray-700">
            No strings. No commitment. We prove it works before you pay a cent.
          </p>
        </div>
      </div>
    </section>
  )
}
