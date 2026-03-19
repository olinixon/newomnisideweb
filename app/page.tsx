"use client"
import { useEffect, useRef } from "react"
import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import HowItWorks from "@/components/HowItWorks"
import WhatWeDo from "@/components/WhatWeDo"
import About from "@/components/About"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

const sections = [
  { id: "hero", color: "#f5f0e8" },
  { id: "services", color: "#e8f4f0" },
  { id: "what-we-do", color: "#2d4f72" },
  { id: "about", color: "#e8f4f0" },
  { id: "contact", color: "#f5f0e8" },
  { id: "footer", color: "#f5f0e8" },
]

function hexToRgb(hex: string) {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  }
}

function lerp(a: string, b: string, t: number) {
  const ca = hexToRgb(a), cb = hexToRgb(b)
  return `rgb(${Math.round(ca.r+(cb.r-ca.r)*t)},${Math.round(ca.g+(cb.g-ca.g)*t)},${Math.round(ca.b+(cb.b-ca.b)*t)})`
}

export default function Home() {
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const els = sections.map(s => ({ ...s, el: document.getElementById(s.id) }))

    // Cache stable offsetTop positions (relative to document, not viewport)
    let positions: { color: string; top: number; height: number }[] = []

    const computePositions = () => {
      positions = els.map(s => ({
        color: s.color,
        top: s.el ? s.el.offsetTop : 0,
        height: s.el ? s.el.offsetHeight : 0,
      }))
    }

    computePositions()
    window.addEventListener("resize", computePositions)

    const handleScroll = () => {
      const midY = window.scrollY + window.innerHeight * 0.5

      for (let i = 0; i < positions.length; i++) {
        const sec = positions[i]
        const bottom = sec.top + sec.height
        if (midY < sec.top || midY > bottom) continue

        const next = positions[i + 1]
        if (next) {
          // blend only over the last 25% of each section
          const progress = (midY - sec.top) / sec.height
          if (progress > 0.75) {
            const t = (progress - 0.75) / 0.25
            if (mainRef.current) mainRef.current.style.backgroundColor = lerp(sec.color, next.color, Math.min(1, t))
          } else {
            if (mainRef.current) mainRef.current.style.backgroundColor = sec.color
          }
        } else {
          if (mainRef.current) mainRef.current.style.backgroundColor = sec.color
        }
        return
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", computePositions)
    }
  }, [])

  return (
    <main ref={mainRef} style={{ backgroundColor: "#f5f0e8" }}>
      <Nav />
      <div id="hero" data-bg="#f5f0e8"><Hero /></div>
      <div id="services" data-bg="#e8f4f0"><HowItWorks /></div>
      <div id="what-we-do" data-bg="#2d4f72"><WhatWeDo /></div>
      <div id="about" data-bg="#e8f4f0"><About /></div>
      <div id="contact" data-bg="#f5f0e8"><Contact /></div>
      <div id="footer" data-bg="#f5f0e8"><Footer /></div>
    </main>
  )
}
