'use client'

import { Home, Clock, Calendar, Heart, CheckCircle, Accessibility } from 'lucide-react'
import { SERVICE_FEATURES } from '@/lib/utils/constants'

const iconMap = {
  home: Home,
  clock: Clock,
  calendar: Calendar,
  heart: Heart,
  'check-circle': CheckCircle,
  accessibility: Accessibility,
} as const

export function Features() {
  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gradient-to-bl from-sage-50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/3 bg-gradient-to-tr from-cream-100 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-forest-50 text-forest-700 text-sm font-medium mb-6">
            Why Choose Us
          </span>
          <h2 className="text-display-sm sm:text-display-md text-forest-900 mb-6">
            Built around your needs,{' '}
            <span className="text-terracotta-500">not ours</span>
          </h2>
          <p className="text-lg text-forest-600 leading-relaxed">
            We understand the unique challenges cancer patients face. Our service was designed
            from the ground up to provide comfort, reliability, and peace of mind.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap]
            return (
              <div
                key={feature.title}
                className="group relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-premium p-8 h-full">
                  {/* Icon container with gradient background */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-sage-200 to-forest-100 rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-forest-50 to-sage-50 border border-sage-100 group-hover:from-sage-100 group-hover:to-forest-100 transition-all duration-500">
                      <Icon className="h-7 w-7 text-forest-600 group-hover:text-forest-700 transition-colors" />
                    </div>
                  </div>

                  <h3 className="text-xl font-display font-semibold text-forest-900 mb-3 group-hover:text-forest-800">
                    {feature.title}
                  </h3>
                  <p className="text-forest-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative corner accent */}
                  <div className="absolute bottom-0 right-0 w-24 h-24 overflow-hidden rounded-br-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-sage-100/50 to-transparent rounded-tl-full" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-6 px-8 py-4 rounded-2xl bg-cream-50 border border-cream-200">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-200 to-forest-200 border-2 border-white flex items-center justify-center"
                  >
                    <span className="text-xs font-medium text-forest-700">
                      {['MT', 'RK', 'SL', 'JW'][i]}
                    </span>
                  </div>
                ))}
              </div>
              <span className="text-sm text-forest-600 ml-2">
                Join <span className="font-semibold text-forest-900">500+</span> patients who trust us
              </span>
            </div>
            <div className="h-8 w-px bg-cream-200" />
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-gold-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="text-sm font-semibold text-forest-900 ml-1">4.9/5</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
