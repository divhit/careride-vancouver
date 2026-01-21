import type { Metadata } from 'next'
import { Fraunces, Outfit } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CareRide Vancouver | Compassionate Cancer Patient Transportation',
  description: 'Dedicated transportation service for chemotherapy patients in Greater Vancouver. We wait with you through treatment and bring you safely home. Available evenings and weekends.',
  keywords: ['cancer transportation', 'chemotherapy rides', 'Vancouver', 'medical transportation', 'patient transport'],
  openGraph: {
    title: 'CareRide Vancouver | Compassionate Cancer Patient Transportation',
    description: 'Dedicated transportation service for chemotherapy patients in Greater Vancouver.',
    type: 'website',
    locale: 'en_CA',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
