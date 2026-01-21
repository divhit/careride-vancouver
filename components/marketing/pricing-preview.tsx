'use client'

import Link from 'next/link'
import { Button } from '@/components/ui'
import { PRICING, formatCurrency } from '@/lib/utils/pricing'
import { Check, MapPin, Sparkles, ArrowRight } from 'lucide-react'

export function PricingPreview() {
  const zones = Object.entries(PRICING.zones)

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream-50 via-white to-sage-50/30" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-terracotta-100/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-sage-100/40 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gold-100 text-gold-800 text-sm font-medium mb-6">
            Transparent Pricing
          </span>
          <h2 className="text-display-sm sm:text-display-md text-forest-900 mb-6">
            Simple, honest{' '}
            <span className="text-terracotta-500">pricing</span>
          </h2>
          <p className="text-lg text-forest-600 leading-relaxed">
            Flat-rate pricing by zone. Every trip includes round-trip service and up to 4 hours of
            wait time at your treatment center. No hidden fees, no surprises.
          </p>
        </div>

        {/* Promo Banner */}
        <div className="mb-12 max-w-2xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-terracotta-500 to-terracotta-600 p-1">
            <div className="relative rounded-xl bg-gradient-to-r from-terracotta-500 to-terracotta-600 px-6 py-4">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">New Patient Special</p>
                    <p className="text-sm text-white/80">Use code WELCOME20 for 20% off your first ride</p>
                  </div>
                </div>
                <span className="px-4 py-2 rounded-full bg-white text-terracotta-600 text-sm font-bold">
                  WELCOME20
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3">
          {zones.map(([zone, details], index) => {
            const isPopular = zone === '2'
            return (
              <div
                key={zone}
                className={`relative group ${isPopular ? 'lg:-mt-4 lg:mb-4' : ''}`}
              >
                {/* Popular badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="px-4 py-1.5 rounded-full bg-forest-900 text-white text-sm font-medium shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`
                  relative h-full rounded-3xl overflow-hidden transition-all duration-500
                  ${isPopular
                    ? 'bg-forest-900 text-white shadow-soft-xl'
                    : 'bg-white border border-cream-200 shadow-soft hover:shadow-soft-lg'
                  }
                `}>
                  {/* Top gradient accent */}
                  <div className={`h-1.5 ${isPopular
                    ? 'bg-gradient-to-r from-terracotta-400 via-gold-400 to-sage-400'
                    : 'bg-gradient-to-r from-sage-300 to-forest-300'
                  }`} />

                  <div className="p-8">
                    {/* Zone info */}
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className={`h-5 w-5 ${isPopular ? 'text-sage-300' : 'text-forest-600'}`} />
                      <h3 className={`font-display font-semibold ${isPopular ? 'text-white' : 'text-forest-900'}`}>
                        {details.name}
                      </h3>
                    </div>

                    <p className={`text-sm mb-6 ${isPopular ? 'text-sage-200' : 'text-forest-500'}`}>
                      {details.description}
                    </p>

                    {/* Price */}
                    <div className="mb-8">
                      <div className="flex items-baseline gap-2">
                        <span className={`text-5xl font-display font-bold ${isPopular ? 'text-white' : 'text-forest-900'}`}>
                          {formatCurrency(details.price)}
                        </span>
                      </div>
                      <p className={`text-sm mt-1 ${isPopular ? 'text-sage-300' : 'text-forest-500'}`}>
                        per round trip
                      </p>
                    </div>

                    {/* Features */}
                    <ul className="space-y-4 mb-8">
                      {[
                        'Door-to-door pickup & return',
                        'Wait time included (up to 4 hrs)',
                        'Assistance to/from vehicle',
                        'Confirmation call day before',
                        'Trained, compassionate drivers',
                      ].map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <div className={`flex-shrink-0 mt-0.5 ${isPopular ? 'text-sage-300' : 'text-sage-500'}`}>
                            <Check className="h-5 w-5" />
                          </div>
                          <span className={`text-sm ${isPopular ? 'text-sage-100' : 'text-forest-600'}`}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Link href="/book" className="block">
                      <Button
                        className={`w-full group ${isPopular
                          ? 'bg-white text-forest-900 hover:bg-cream-50'
                          : ''
                        }`}
                        variant={isPopular ? 'default' : 'outline'}
                        size="lg"
                      >
                        Book Now
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-forest-600 mb-4">
            Regular appointments? Save up to 15% with our treatment packages.
          </p>
          <Link href="/pricing">
            <Button variant="link" className="text-forest-700 hover:text-forest-900 font-semibold">
              View all pricing options
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
