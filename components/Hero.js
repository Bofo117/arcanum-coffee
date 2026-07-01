'use client'

import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 gradient-coffee">
        
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M30 5L5 30l25 25 25-25L30 5z%22 fill=%22none%22 stroke=%22rgba(255,255,255,0.05)%22 stroke-width=%221%22/%3E%3C/svg%3E')] opacity-20"></div>
      </div>
      
      {/* Animated coffee beans particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl opacity-10 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          >
            ☕
          </div>
        ))}
      </div>
      
      <div className="relative z-10 text-center text-white px-4">
        <div className="animate-fade-in-up">
          <div className="text-7xl mb-6">☕</div>
          <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 bg-gradient-to-r from-gold to-cream bg-clip-text text-transparent">
            Arcanum Coffee
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-cream/90 max-w-2xl mx-auto">
            Where every cup tells a story. Experience the art of specialty coffee crafted with passion and precision.
          </p>
          <div className="flex gap-4 justify-center">
            <a 
              href="#contact" 
              className="px-8 py-3 gradient-gold text-coffee-dark font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all inline-flex items-center gap-2"
            >
              Visit Us <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="#features" 
              className="px-8 py-3 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}