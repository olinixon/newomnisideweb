export default function WhatWeDo() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section headline */}
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4 text-center">
          Built to{" "}
          <span style={{ color: "#a8cce0" }}>deliver.</span>
        </h2>
        <p className="text-base mb-12 text-center" style={{ color: "rgba(255,255,255,0.75)" }}>
          Voice. Email. Workflows. Dashboards. The full system, done for you.
        </p>

        {/* 2x2 grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="rounded-3xl p-7" style={{ backgroundColor: "#ffffff" }}>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Discovery</h3>
            <p className="text-base text-gray-600 leading-relaxed">
              We map your customer database and identify your highest-value past jobs.
            </p>
          </div>

          <div className="rounded-3xl p-7" style={{ backgroundColor: "#d4e4f5" }}>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Prototype</h3>
            <p className="text-base leading-relaxed text-gray-600">
              Your AI voice agent and email sequences, built and tested before a single call goes out.
            </p>
          </div>

          <div className="rounded-3xl p-7" style={{ backgroundColor: "#f5f0e8" }}>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Integrate</h3>
            <p className="text-base leading-relaxed text-gray-600">
              We connect your calendar, CRM, and workflows. Full QA before launch.
            </p>
          </div>

          <div className="rounded-3xl p-7" style={{ backgroundColor: "#e8f4f0" }}>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Go Live</h3>
            <p className="text-base leading-relaxed text-gray-600">
              Outreach begins. Live KPI dashboard tracks every call, booking, and dollar.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
