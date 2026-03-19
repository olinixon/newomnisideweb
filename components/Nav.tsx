"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const links = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[rgba(8,8,8,0.9)] backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className={cn("flex items-center gap-2 font-bold text-lg transition-colors", scrolled ? "text-white" : "text-gray-900")}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19.5 6.5 A9 9 0 1 0 19.5 17.5" stroke="#396594" strokeWidth="3.5" strokeLinecap="round"/>
            <circle cx="12" cy="12" r="2.5" fill="#396594"/>
          </svg>
          Omniside AI
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn("text-sm transition-colors", scrolled ? "text-white/70 hover:text-white" : "text-gray-500 hover:text-gray-900")}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://calendly.com/oli-omnisideai/30min"
            target="_blank"
            rel="noopener noreferrer"
            className={cn("inline-flex items-center rounded-lg px-5 py-2 text-sm font-semibold transition-colors", scrolled ? "bg-white text-gray-900 hover:bg-gray-100" : "bg-gray-900 text-white hover:bg-gray-800")}
          >
            Book a Call
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={cn("md:hidden p-2 transition-colors", scrolled ? "text-white" : "text-gray-900")}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[rgba(8,8,8,0.97)] border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-white/70 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://calendly.com/oli-omnisideai/30min"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center rounded-lg bg-white px-5 py-2 text-sm font-semibold text-gray-900 w-fit hover:bg-gray-100 transition-colors"
          >
            Book a Call
          </a>
        </div>
      )}
    </nav>
  )
}
