import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui'
import { COMPANY } from '@/lib/utils/constants'

export const metadata: Metadata = {
  title: 'FAQ | CareRide Vancouver',
  description: 'Frequently asked questions about CareRide Vancouver cancer patient transportation service.',
}

const faqs = [
  {
    category: 'Booking & Scheduling',
    questions: [
      {
        q: 'How do I book a ride?',
        a: 'You can book online through our website, call us directly, or create an account for faster future bookings. We recommend booking at least 48 hours in advance for your first appointment.',
      },
      {
        q: 'How far in advance should I book?',
        a: 'We recommend booking 48 hours in advance when possible. However, we understand that treatment schedules can change unexpectedly. Contact us for same-day or next-day bookings and we\'ll do our best to accommodate you.',
      },
      {
        q: 'Can I book recurring rides for my treatment schedule?',
        a: 'Yes! For patients with regular treatment schedules (like daily radiation or weekly chemo), we can set up recurring bookings. This ensures you always have a ride scheduled and often qualifies for package pricing.',
      },
      {
        q: 'What if I need to cancel or reschedule?',
        a: 'Cancel or reschedule up to 24 hours before your appointment for a full refund. Cancellations within 24 hours are charged 50% of the trip cost. Package trips can be rescheduled without penalty.',
      },
    ],
  },
  {
    category: 'Service Details',
    questions: [
      {
        q: 'Do you wait during my treatment?',
        a: 'Yes! Your driver stays at the treatment facility for the duration of your appointment, up to 4 hours included in the base price. For longer treatments, additional wait time is $15/hour.',
      },
      {
        q: 'What areas do you serve?',
        a: 'We serve Greater Vancouver and Fraser Valley, including Vancouver, Burnaby, New Westminster, Richmond, North Vancouver, Coquitlam, Surrey, Langley, Delta, and White Rock. Contact us if your location isn\'t listed.',
      },
      {
        q: 'What treatment centers do you go to?',
        a: 'We transport patients to all major treatment centers including BC Cancer (Vancouver, Surrey, Abbotsford), VGH, St. Paul\'s Hospital, Royal Columbian Hospital, Surrey Memorial, and other facilities.',
      },
      {
        q: 'Are you available on weekends?',
        a: 'Yes! We operate 7 days a week, including weekends and most holidays. Weekend hours are 7:00 AM - 6:00 PM.',
      },
      {
        q: 'Can you accommodate wheelchairs?',
        a: 'Yes, we can accommodate both manual and electric wheelchairs with advance notice. Please let us know when booking so we can assign an appropriate vehicle.',
      },
    ],
  },
  {
    category: 'Pricing & Payment',
    questions: [
      {
        q: 'How much does a ride cost?',
        a: 'Pricing is based on zones determined by distance from your treatment center. Zone 1 (0-15km) is $55, Zone 2 (15-30km) is $80, and Zone 3 (30-50km) is $115. All trips include round-trip service and up to 4 hours of wait time.',
      },
      {
        q: 'What\'s included in the price?',
        a: 'Every trip includes: door-to-door pickup and return, wait time at the treatment center (up to 4 hours), assistance to and from the vehicle, and a confirmation call the day before.',
      },
      {
        q: 'Do you offer discounts for regular patients?',
        a: 'Yes! Our weekly package (5 trips) offers 15% off, and our monthly package (20 trips) offers 20% off. Packages can be used across different zones.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit cards, debit cards, and e-transfer. Payment is processed at the time of booking for single trips, or in advance for packages.',
      },
      {
        q: 'Do you offer financial assistance?',
        a: 'We believe cost shouldn\'t be a barrier to treatment. If you\'re facing financial hardship, please contact us to discuss options. We work with some cancer support organizations to provide assistance.',
      },
    ],
  },
  {
    category: 'Safety & Quality',
    questions: [
      {
        q: 'Are your drivers licensed and insured?',
        a: 'Yes. All our drivers hold Class 4 BC driver\'s licenses, have passed vulnerable sector police checks, carry full commercial insurance, and are first aid certified.',
      },
      {
        q: 'What safety measures do you have in place?',
        a: 'Our vehicles are regularly inspected and sanitized. Drivers follow strict health protocols. We maintain detailed records of all trips for safety and accountability.',
      },
      {
        q: 'What if I have a medical emergency during the ride?',
        a: 'Our drivers are first aid certified and trained to handle emergencies. They\'ll call 911 immediately if needed and stay with you until help arrives. We also keep your emergency contact information on file.',
      },
    ],
  },
  {
    category: 'Patient Needs',
    questions: [
      {
        q: 'What if I feel unwell during or after treatment?',
        a: 'We understand. Our drivers are experienced with cancer patients and carry comfort items like blankets and bags in case of nausea. We drive smoothly and can make stops if needed.',
      },
      {
        q: 'Can a family member or caregiver ride along?',
        a: 'Absolutely! One companion can ride with you at no extra charge. If you need to bring more people, please let us know in advance.',
      },
      {
        q: 'What if my treatment runs longer than expected?',
        a: 'No problem—your driver will wait. Treatments can vary, and we never rush you. Simply let your driver know if there are significant delays. Wait time beyond 4 hours is charged at $15/hour.',
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            Find answers to common questions about our cancer patient transportation service.
            Can't find what you're looking for?{' '}
            <Link href="/contact" className="text-primary-600 hover:underline">
              Contact us
            </Link>
            .
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="mt-16 space-y-16">
          {faqs.map((section) => (
            <div key={section.category}>
              <h2 className="text-2xl font-bold text-gray-900 border-b pb-4">
                {section.category}
              </h2>
              <dl className="mt-6 space-y-8">
                {section.questions.map((faq) => (
                  <div key={faq.q}>
                    <dt className="text-lg font-semibold text-gray-900">
                      {faq.q}
                    </dt>
                    <dd className="mt-2 text-gray-600">
                      {faq.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-primary-50 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-semibold text-gray-900">
            Still have questions?
          </h2>
          <p className="mt-2 text-gray-600">
            We're here to help. Give us a call or send us a message.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
            <a href={`tel:${COMPANY.phone}`}>
              <Button>Call {COMPANY.phone}</Button>
            </a>
            <Link href="/contact">
              <Button variant="outline">Send a Message</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
