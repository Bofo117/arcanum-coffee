import { Inter, Playfair_Display } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair'
})

export const metadata = {
  title: 'Arcanum Coffee | Specialty Coffee Experience',
  description: 'Discover the art of specialty coffee at Arcanum Coffee. Handcrafted beverages, premium beans, and an unforgettable experience.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  )
}