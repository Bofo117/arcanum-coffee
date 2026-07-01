'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import NewsletterForm from '@/components/NewsletterForm'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-display text-center mb-12">Why Arcanum?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '☕',
                title: 'Premium Beans',
                description: 'Sourced directly from sustainable farms in Ethiopia, Colombia, and Guatemala.'
              },
              {
                icon: '🎨',
                title: 'Artisan Crafted',
                description: 'Every cup is carefully prepared by our skilled baristas using precision techniques.'
              },
              {
                icon: '🌿',
                title: 'Eco-Friendly',
                description: 'Committed to sustainability with compostable packaging and zero-waste practices.'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-display mb-3">{feature.title}</h3>
                <p className="text-coffee-medium/80">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Forms Section */}
      <section className="py-20 px-4 gradient-coffee">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <NewsletterForm />
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}