'use client'

import Link from 'next/link'
import { Button } from '@/components/ui'
import { Phone, ArrowRight, Heart } from 'lucide-react'
import { COMPANY } from '@/lib/utils/constants'

export function CTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-forest-900" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-terracotta-400 via-gold-400 to-sage-400" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-sage-600/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-terracotta-500/10 rounded-full blur-3xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur border border-white/10 mb-8">
              <Heart className="h-4 w-4 text-terracotta-300" />
              <span className="text-sm font-medium text-sage-200">Here for you, every step</span>
            </div>

            <h2 className="text-display-sm sm:text-display-md text-white mb-6">
              Ready to book{' '}
              <span className="text-terracotta-300">your ride?</span>
            </h2>

            <p className="text-lg text-sage-200 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
              Let us take care of the transportation so you can focus on your health.
              Book online in minutes or call us—we're here to help you every step of your journey.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Link href="/book">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-white text-forest-900 hover:bg-cream-50 group"
                >
                  Book Online Now
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <a href={`tel:${COMPANY.phone}`}>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 hover:border-white/50"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  {COMPANY.phone}
                </Button>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-6 text-sm text-sage-300">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-400" />
                Available 7 days a week
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-400" />
                Extended hours
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-400" />
                Wheelchair accessible
              </span>
            </div>
          </div>

          {/* Visual Element */}
          <div className="flex-shrink-0 hidden lg:block">
            <div className="relative">
              {/* Floating cards */}
              <div className="absolute -top-8 -left-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="bg-white rounded-2xl p-4 shadow-soft-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-100">
                      <svg className="h-6 w-6 text-sage-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-forest-900">Booking Confirmed</p>
                      <p className="text-sm text-forest-500">Tomorrow at 9:00 AM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-8 -right-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <div className="bg-white rounded-2xl p-4 shadow-soft-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-100">
                      <Heart className="h-6 w-6 text-terracotta-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-forest-900">Driver assigned</p>
                      <p className="text-sm text-forest-500">Michael will pick you up</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main card */}
              <div className="w-72 h-72 rounded-3xl bg-gradient-to-br from-sage-400/20 to-forest-600/20 backdrop-blur border border-white/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mb-4">
                    <Heart className="h-10 w-10 text-white" />
                  </div>
                  <p className="text-xl font-display font-semibold text-white">Peace of Mind</p>
                  <p className="text-sage-300 text-sm mt-1">Every step of the way</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
