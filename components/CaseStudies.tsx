export default function CaseStudies() {
  return (
    <section className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section headline */}
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4">
          Real systems.
        </h2>
        <p className="text-lg text-gray-400 mb-16 max-w-xl">
          Deployed for trade businesses across New Zealand.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Card 1 — Mint */}
          <div className="rounded-3xl p-10 flex flex-col gap-6" style={{ backgroundColor: "#d4f0e8" }}>
            <span className="inline-flex w-fit rounded-full px-4 py-1.5 text-sm font-semibold text-gray-800" style={{ backgroundColor: "rgba(0,0,0,0.08)" }}>
              Guttering · Auckland
            </span>
            <div className="flex-1">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Gutter cleaning reactivation
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Automated outreach to past install customers to rebook recurring cleaning jobs. Full
                AI voice + email workflow deployed in under 2 weeks.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Voice AI", "Email Automation", "Lead Reactivation"].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-gray-800"
                  style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2 — Dark */}
          <div className="rounded-3xl p-10 flex flex-col gap-6" style={{ backgroundColor: "#111111" }}>
            <span className="inline-flex w-fit rounded-full px-4 py-1.5 text-sm font-semibold text-white" style={{ backgroundColor: "#2563EB" }}>
              Solar · Christchurch
            </span>
            <div className="flex-1">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Dormant database reactivation
              </h3>
              <p className="text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                Lead reactivation campaign targeting dormant install database. Inbound + outbound AI
                agents with automated follow-up workflows.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Voice AI", "Workflow Automation", "Database Reactivation"].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ backgroundColor: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.75)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
