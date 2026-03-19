import Link from "next/link"

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-12">
          <span>&#8592;</span> Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-400 mb-10">Last updated: 19 March 2026</p>

        <div className="flex flex-col gap-6 text-base text-gray-700 leading-relaxed">
          <p>
            We collect the information you provide (name, email, phone, company, and any notes) to deliver demos, schedule calls, and provide our services. When you test our voice agents, we may securely store call logs and transcripts to improve performance and quality.
          </p>
          <p>
            We use trusted service providers (such as Retell, Vapi, Telnyx, Make.com, Google Workspace/Sheets, and Calendly) to operate our systems. These providers process information only on our behalf and under strict confidentiality and security requirements.
          </p>
          <p>
            We do not sell or share your data for marketing purposes. We retain data only as long as necessary to provide our services, meet legal obligations, or maintain business records.
          </p>
          <p>
            Under the New Zealand Privacy Act 2020, you have the right to request access to, or correction/deletion of, your personal information at any time.
          </p>
          <p>
            Security matters — access is limited to authorised staff, and we apply data-minimisation and regular audits to protect your information.
          </p>
          <p>
            Contact: <a href="mailto:oli@omnisideai.com" className="underline hover:text-gray-900 transition-colors">oli@omnisideai.com</a>
          </p>
        </div>
      </div>
    </main>
  )
}
