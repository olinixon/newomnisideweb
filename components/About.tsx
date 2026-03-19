export default function About() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section headline */}
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-10 text-center">
          Done for{" "}
          <span style={{ color: "#396594" }}>you.</span>
        </h2>

        {/* Two cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left card — Dark */}
          <div className="rounded-3xl p-7 flex flex-col gap-5" style={{ backgroundColor: "#396594" }}>
            <h3 className="text-2xl font-bold text-white">
              Auckland-based. Founder-led.
            </h3>
            <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
              Omniside AI was founded by Oli Nixon. We build and run the complete system — voice
              agents, email sequences, workflows, and reporting. You don&apos;t touch a thing.
            </p>
            <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
              We&apos;ve deployed AI reactivation systems for guttering, solar, and home service
              businesses across New Zealand. We&apos;re not a SaaS tool — we&apos;re a team that
              delivers results.
            </p>
            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 mt-1">
              {["NZ Businesses", "Done-for-you", "Guardrails & QA"].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.75)" }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right card — White, case studies stacked */}
          <div className="rounded-3xl p-7 flex flex-col gap-4" style={{ backgroundColor: "#ffffff" }}>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Case Studies</p>

            {/* Row 1 */}
            <div className="flex flex-col gap-1.5">
              <p className="text-sm font-semibold text-gray-900">Guttering · Auckland</p>
              <p className="text-base text-gray-600 leading-relaxed">
                Outreach to past install customers to rebook recurring cleaning jobs. Voice + email deployed in under 2 weeks.
              </p>
            </div>

            <div className="border-t border-gray-100" />

            {/* Row 2 */}
            <div className="flex flex-col gap-1.5">
              <p className="text-sm font-semibold text-gray-900">Solar · Christchurch</p>
              <p className="text-base text-gray-600 leading-relaxed">
                Dormant database reactivation. AI voice agents + automated follow-up workflows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
