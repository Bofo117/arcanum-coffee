export default function Footer() {
  return (
    <footer className="bg-coffee-dark text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">☕</span>
              <h3 className="text-xl font-display">Arcanum Coffee</h3>
            </div>
            <p className="text-cream/70">
              Crafting exceptional coffee experiences since 2024.
            </p>
          </div>
          
          <div>
            <h4 className="font-display text-lg mb-4">Quick Links</h4>
            <div className="space-y-2 text-cream/70">
              <a href="#home" className="block hover:text-gold transition-colors">Home</a>
              <a href="#features" className="block hover:text-gold transition-colors">Features</a>
              <a href="#menu" className="block hover:text-gold transition-colors">Menu</a>
              <a href="#contact" className="block hover:text-gold transition-colors">Contact</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display text-lg mb-4">Contact Info</h4>
            <div className="space-y-2 text-cream/70">
              <p>📍 123 Coffee Street, Bean City</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>✉️ hello@arcanumcoffee.com</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-cream/50">
          <p>&copy; 2024 Arcanum Coffee. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}