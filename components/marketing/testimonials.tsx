'use client'

import { Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Margaret T.',
    location: 'Vancouver',
    text: 'After 30 radiation treatments, I couldn\'t have managed without CareRide. My driver was always on time and so understanding about my fatigue. Knowing someone would wait for me made all the difference.',
    rating: 5,
    treatment: 'Radiation Therapy',
  },
  {
    name: 'Robert K.',
    location: 'Burnaby',
    text: 'The weekend availability was crucial for me. Other services don\'t operate on Saturdays, but CareRide was there every time I needed them. Professional and compassionate.',
    rating: 5,
    treatment: 'Chemotherapy',
  },
  {
    name: 'Susan L.',
    location: 'Surrey',
    text: 'My husband has mobility issues and uses a wheelchair. CareRide could accommodate him when no one else could. They treated us with such dignity and care.',
    rating: 5,
    treatment: 'BC Cancer Surrey',
  },
]

export function Testimonials() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-cream-50" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sage-100/50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-terracotta-100/30 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-sm font-medium mb-6">
            Patient Stories
          </span>
          <h2 className="text-display-sm sm:text-display-md text-forest-900 mb-6">
            Trusted by patients across{' '}
            <span className="text-terracotta-500">Greater Vancouver</span>
          </h2>
          <p className="text-lg text-forest-600 leading-relaxed">
            Hear from patients and families who have experienced our compassionate service
            during their treatment journey.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="group relative"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative h-full bg-white rounded-3xl p-8 shadow-soft border border-cream-200 hover:shadow-soft-lg hover:border-sage-200 transition-all duration-500">
                {/* Quote icon */}
                <div className="absolute -top-4 left-8">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta-100">
                    <Quote className="h-4 w-4 text-terracotta-500" />
                  </div>
                </div>

                {/* Rating stars */}
                <div className="flex gap-1 mb-6 pt-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-gold-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote text */}
                <blockquote className="mb-8">
                  <p className="text-forest-700 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                </blockquote>

                {/* Author info */}
                <div className="flex items-center gap-4 pt-6 border-t border-cream-200">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sage-100 to-forest-100">
                    <span className="text-sm font-semibold text-forest-700">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-forest-900">{testimonial.name}</p>
                    <p className="text-sm text-forest-500">{testimonial.location} • {testimonial.treatment}</p>
                  </div>
                </div>

                {/* Decorative corner */}
                <div className="absolute bottom-0 right-0 w-20 h-20 overflow-hidden rounded-br-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-sage-50 to-transparent rounded-tl-full" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap justify-center items-center gap-8 px-8 py-4 rounded-2xl bg-white shadow-soft border border-cream-200">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-display font-bold text-forest-900">500+</span>
              <span className="text-sm text-forest-600">Patients<br/>Served</span>
            </div>
            <div className="h-10 w-px bg-cream-200" />
            <div className="flex items-center gap-2">
              <span className="text-3xl font-display font-bold text-forest-900">4.9</span>
              <div className="flex flex-col items-start">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-gold-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs text-forest-500">Rating</span>
              </div>
            </div>
            <div className="h-10 w-px bg-cream-200" />
            <div className="flex items-center gap-2">
              <span className="text-3xl font-display font-bold text-forest-900">99%</span>
              <span className="text-sm text-forest-600">On-Time<br/>Rate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
