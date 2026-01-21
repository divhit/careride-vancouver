'use client'

import Link from 'next/link'
import { Button } from '@/components/ui'
import { Phone, Clock, Calendar, Heart, Shield, ArrowRight } from 'lucide-react'
import { COMPANY } from '@/lib/utils/constants'

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Organic Background */}
      <div className="absolute inset-0 bg-cream-50">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-sage-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-terracotta-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-100/20 rounded-full blur-3xl" />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #1B4332 1px, transparent 1px), linear-gradient(to bottom, #1B4332 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="max-w-2xl stagger-children">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-sage-200 shadow-soft mb-8">
              <span className="flex h-2 w-2 rounded-full bg-sage-500 animate-pulse" />
              <span className="text-sm font-medium text-forest-700">Serving Greater Vancouver</span>
            </div>

            <h1 className="text-display-md sm:text-display-lg lg:text-display-xl text-forest-900 text-balance">
              Your treatment journey,{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-terracotta-500">our priority</span>
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-terracotta-200" viewBox="0 0 200 12" preserveAspectRatio="none">
                  <path d="M0,8 Q50,0 100,8 T200,8" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>

            <p className="mt-8 text-xl text-forest-700/80 leading-relaxed max-w-xl">
              Dedicated transportation for chemotherapy and radiation patients.
              We pick you up, wait during your treatment, and bring you safely home—with
              compassion every step of the way.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/book">
                <Button size="lg" className="w-full sm:w-auto group">
                  Book Your Ride
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <a href={`tel:${COMPANY.phone}`}>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Phone className="mr-2 h-5 w-5" />
                  {COMPANY.phone}
                </Button>
              </a>
            </div>

            {/* Trust indicators */}
            <div className="mt-14 pt-8 border-t border-cream-200">
              <p className="text-sm font-medium text-forest-600 mb-4">Why patients trust us</p>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                {[
                  { icon: Clock, label: 'We Wait', desc: 'Up to 4 hours' },
                  { icon: Calendar, label: '7 Days', desc: 'Including weekends' },
                  { icon: Heart, label: 'Compassionate', desc: 'Trained drivers' },
                  { icon: Shield, label: 'Licensed', desc: 'Fully insured' },
                ].map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="group">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-soft border border-cream-200 group-hover:border-sage-300 transition-colors">
                        <Icon className="h-5 w-5 text-forest-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-forest-900 text-sm">{label}</p>
                        <p className="text-xs text-forest-500">{desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative lg:pl-8">
            {/* Main visual card */}
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-sage-200/50 rounded-3xl blur-xl" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-terracotta-200/40 rounded-3xl blur-xl" />

              {/* Main card */}
              <div className="relative bg-white rounded-4xl shadow-soft-xl overflow-hidden border border-cream-200">
                {/* Top accent bar */}
                <div className="h-2 bg-gradient-to-r from-forest-600 via-sage-500 to-terracotta-400" />

                <div className="p-10">
                  {/* Hospitals served */}
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-forest-100 to-sage-100 mb-6">
                      <Heart className="h-10 w-10 text-forest-600" />
                    </div>
                    <h3 className="text-2xl font-display font-semibold text-forest-900 mb-2">
                      Treatment Centers We Serve
                    </h3>
                    <p className="text-forest-600">Across Greater Vancouver & Fraser Valley</p>
                  </div>

                  {/* Hospital logos/names */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      'BC Cancer Vancouver',
                      'Vancouver General',
                      "St. Paul's Hospital",
                      'Surrey Memorial',
                      'Royal Columbian',
                      'BC Cancer Surrey',
                    ].map((hospital) => (
                      <div
                        key={hospital}
                        className="px-4 py-3 rounded-xl bg-cream-50 border border-cream-200 text-center text-sm font-medium text-forest-700 hover:border-sage-300 hover:bg-sage-50/50 transition-all cursor-default"
                      >
                        {hospital}
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="mt-8 pt-8 border-t border-cream-200 grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-3xl font-display font-bold text-forest-900">500+</p>
                      <p className="text-sm text-forest-600">Patients helped</p>
                    </div>
                    <div>
                      <p className="text-3xl font-display font-bold text-forest-900">4.9</p>
                      <p className="text-sm text-forest-600">Rating</p>
                    </div>
                    <div>
                      <p className="text-3xl font-display font-bold text-forest-900">99%</p>
                      <p className="text-sm text-forest-600">On-time</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating testimonial card */}
              <div className="absolute -bottom-8 -left-8 max-w-xs animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                <div className="bg-white rounded-2xl p-5 shadow-soft-lg border border-cream-200">
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-gold-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-forest-700 italic leading-relaxed">
                    "The compassion and reliability of CareRide made my treatment journey so much easier."
                  </p>
                  <p className="mt-3 text-sm font-medium text-forest-900">— Margaret T., Vancouver</p>
                </div>
              </div>

              {/* Licensed badge */}
              <div className="absolute -top-4 -right-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <div className="bg-white rounded-xl px-4 py-3 shadow-soft border border-cream-200">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-100">
                      <svg className="h-5 w-5 text-sage-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-forest-900 text-sm">Licensed & Insured</p>
                      <p className="text-xs text-forest-500">BC Passenger Transportation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
