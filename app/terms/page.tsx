import Link from "next/link"

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-12">
          <span>&#8592;</span> Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-400 mb-10">Last updated: 19 March 2026</p>

        <div className="flex flex-col gap-6 text-base text-gray-700 leading-relaxed">
          <p>
            By using our website, demo forms, or voice agents, you agree to these terms. Demo systems are provided &quot;as is&quot; for evaluation only and may be recorded to monitor quality and performance.
          </p>
          <p>
            All software, prompts, call flows, and documentation are the intellectual property of Omniside AI, unless otherwise stated in a written agreement. You may not copy, resell, or reverse-engineer our systems or content.
          </p>
          <p>
            Project fees, deliverables, and service levels are defined in your signed proposal or order form. After-hours or missed-call coverage and third-party integrations (e.g. phone, calendar, CRM) depend on systems you control and maintain.
          </p>
          <p>
            To the extent permitted by New Zealand law, our total liability is limited to the fees paid by you in the preceding three months. We are not liable for any indirect or consequential losses.
          </p>
          <p>
            Note: Live demo calls are provided free of charge and do not create any obligation to purchase services.
          </p>
          <p>
            <strong>Governing law: New Zealand.</strong>
          </p>
          <p>
            Contact: <a href="mailto:oli@omnisideai.com" className="underline hover:text-gray-900 transition-colors">oli@omnisideai.com</a>
          </p>
        </div>
      </div>
    </main>
  )
}
