'use client'

import { useState } from 'react'
import { Send, Mail } from 'lucide-react'
import toast from 'react-hot-toast'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address')
      return
    }
    
    setLoading(true)
    
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      
      const data = await response.json()
      
      if (response.ok) {
        toast.success('Welcome to the Arcanum family! ☕')
        setEmail('')
      } else {
        toast.error(data.error || 'Something went wrong')
      }
    } catch (error) {
      toast.error('Failed to subscribe. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
      <div className="flex items-center gap-3 mb-6">
        <Mail className="w-8 h-8 text-gold" />
        <h3 className="text-2xl font-display text-white">Stay Updated</h3>
      </div>
      <p className="text-cream/80 mb-6">
        Join our newsletter for exclusive offers, new menu items, and coffee tips.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder:text-white/60 focus:outline-none focus:border-gold transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 gradient-gold text-coffee-dark font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
        >
          {loading ? (
            'Subscribing...'
          ) : (
            <>
              Subscribe <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  )
}