'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">☕</span>
            <h1 className="text-2xl font-display font-bold bg-gradient-to-r from-coffee-dark to-gold bg-clip-text text-transparent">
              Arcanum
            </h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover:text-gold transition-colors">Home</a>
            <a href="#features" className="hover:text-gold transition-colors">Features</a>
            <a href="#menu" className="hover:text-gold transition-colors">Menu</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
          </div>
          
          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <a href="#home" className="block hover:text-gold transition-colors">Home</a>
            <a href="#features" className="block hover:text-gold transition-colors">Features</a>
            <a href="#menu" className="block hover:text-gold transition-colors">Menu</a>
            <a href="#contact" className="block hover:text-gold transition-colors">Contact</a>
          </div>
        )}
      </div>
    </nav>
  )
}