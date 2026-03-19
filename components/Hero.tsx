"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const titles = [
  "automatically.",
  "effortlessly.",
  "profitably.",
  "consistently.",
  "reliably.",
]

const trustSignals = [
  "NZ & AU",
]

export default function Hero() {
  const [titleNumber, setTitleNumber] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleNumber((prev) => (prev + 1) % titles.length)
    }, 1400)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center text-center">
        {/* Label pill */}
        <span className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium mb-8" style={{ backgroundColor: "#dce8f5", color: "#396594" }}>
          AI-Powered Lead Reactivation
        </span>

        {/* Main headline */}
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 leading-tight max-w-3xl">
          We rebook your past customers —
        </h1>

        {/* Animated cycling word */}
        <div className="relative h-16 md:h-20 w-full flex items-center justify-center mt-2 mb-6 overflow-hidden">
          {titles.map((title, index) => (
            <motion.span
              key={index}
              className="absolute text-5xl md:text-6xl font-bold tracking-tight"
              style={{ color: "#396594" }}
              initial={{ opacity: 0, y: 150 }}
              transition={{ type: "spring", stiffness: 50 }}
              animate={
                titleNumber === index
                  ? { y: 0, opacity: 1 }
                  : { y: index === (titleNumber - 1 + titles.length) % titles.length ? -150 : 150, opacity: 0 }
              }
            >
              {title}
            </motion.span>
          ))}
        </div>

        {/* Subheadline */}
        <p className="text-lg text-gray-500 max-w-2xl leading-relaxed mb-10">
          Your old customers are your next booked jobs. We make it happen automatically.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <Button asChild size="lg" className="bg-[#396594] hover:bg-[#2d5580] text-white rounded-lg px-8 text-base">
            <a href="#contact">Book a Discovery Call</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-lg px-8 text-base border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900">
            <a href="#contact">Get in Touch</a>
          </Button>
        </div>

        {/* Trust signals */}
        <div className="flex flex-wrap justify-center gap-6">
          {trustSignals.map((signal) => (
            <div key={signal} className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "#396594" }} />
              <span>{signal}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
