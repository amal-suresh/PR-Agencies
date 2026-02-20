import './globals.css'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import { Poppins, Playfair_Display, Inter } from 'next/font/google'

// Primary font for body text
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

// Elegant font for headings
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-playfair',
  display: 'swap',
})

// Modern font for UI elements
const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  title: {
    default: 'PR Agencies - Premium Fireworks & Crackers Shop | Wayanad Pulpally',
    template: '%s | PR Agencies'
  },
  description: 'Kerala\'s leading fireworks and crackers shop offering premium quality products and professional PR services. Safe, certified, and affordable crackers for all celebrations in Wayanad.',
  keywords: 'fireworks Kerala, crackers Wayanad, Pulpally fireworks, PR services, Diwali crackers, festival fireworks, wedding fireworks, PR Agencies, safe fireworks, certified crackers, Wayanad celebrations',
  authors: [{ name: 'PR Agencies' }],
  creator: 'PR Agencies',
  publisher: 'PR Agencies',
  openGraph: {
    title: 'PR Agencies - Premium Fireworks & Crackers',
    description: 'Kerala\'s leading fireworks shop in Wayanad Pulpally',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PR Agencies - Premium Fireworks & Crackers',
    description: 'Kerala\'s leading fireworks shop in Wayanad Pulpally',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable} ${inter.variable}`}>
      <body className={`${poppins.className} antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  )
}