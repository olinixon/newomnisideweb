
export default function Footer() {
  return (
    <footer className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-12">
          {/* Logo + tagline */}
          <div className="flex flex-col gap-3 max-w-xs">
            <div className="flex items-center gap-2 text-gray-900 font-bold text-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.5 6.5 A9 9 0 1 0 19.5 17.5" stroke="#396594" strokeWidth="3.5" strokeLinecap="round"/>
                <circle cx="12" cy="12" r="2.5" fill="#396594"/>
              </svg>
              Omniside AI
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Your old customers are your next booked jobs. We make it happen automatically.
            </p>
            <p className="text-xs text-gray-400">
              Serving NZ &amp; AU businesses
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
              Navigation
            </h4>
            {[
              { label: "About", href: "#about" },
              { label: "Services", href: "#services" },
              { label: "Contact", href: "#contact" },
            ].map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
              Legal
            </h4>
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
            ].map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 text-sm text-center text-gray-400">
          &copy; 2026 Omniside AI. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
