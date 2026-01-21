import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Heart } from 'lucide-react'
import { COMPANY, NAVIGATION } from '@/lib/utils/constants'

export function Footer() {
  return (
    <footer className="relative bg-forest-950 text-sage-200 overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sage-500 via-terracotta-400 to-gold-400" />

      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-forest-900/50 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-sage-900/30 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <h2 className="text-2xl font-display font-bold text-white">{COMPANY.name}</h2>
            </Link>
            <p className="mt-4 text-sm text-sage-300 leading-relaxed">
              {COMPANY.tagline}. Serving Greater Vancouver and Fraser Valley with compassionate, reliable transportation for cancer patients.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-sage-400">
              <Heart className="h-4 w-4 text-terracotta-400" />
              <span>Here for you, every step of the way</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-4">
              {NAVIGATION.marketing.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-sage-300 hover:text-white transition-colors inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Patients */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-6">
              For Patients
            </h3>
            <ul className="space-y-4">
              <li>
                <Link href="/book" className="text-sm text-sage-300 hover:text-white transition-colors inline-block">
                  Book a Ride
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-sm text-sage-300 hover:text-white transition-colors inline-block">
                  Patient Login
                </Link>
              </li>
              <li>
                <Link href="/signup" className="text-sm text-sage-300 hover:text-white transition-colors inline-block">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-sage-300 hover:text-white transition-colors inline-block">
                  Help & FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-6">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-center gap-3 text-sm text-sage-300 hover:text-white transition-colors group"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-800 group-hover:bg-forest-700 transition-colors">
                    <Phone className="h-5 w-5 text-sage-400" />
                  </div>
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 text-sm text-sage-300 hover:text-white transition-colors group"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-800 group-hover:bg-forest-700 transition-colors">
                    <Mail className="h-5 w-5 text-sage-400" />
                  </div>
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-sage-300">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-800">
                  <MapPin className="h-5 w-5 text-sage-400" />
                </div>
                {COMPANY.address}
              </li>
              <li className="flex items-center gap-3 text-sm text-sage-300">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-800">
                  <Clock className="h-5 w-5 text-sage-400" />
                </div>
                <div>
                  <p>Mon-Fri: {COMPANY.hours.weekdays}</p>
                  <p>Sat-Sun: {COMPANY.hours.weekends}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-forest-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-sage-400">
              &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-sage-400">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
