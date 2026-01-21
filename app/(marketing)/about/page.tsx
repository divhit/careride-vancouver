import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui'
import { Heart, Shield, Clock, Users, Award, MapPin } from 'lucide-react'
import { COMPANY } from '@/lib/utils/constants'

export const metadata: Metadata = {
  title: 'About Us | CareRide Vancouver',
  description: 'Learn about CareRide Vancouver - our mission, values, and commitment to compassionate cancer patient transportation.',
}

const values = [
  {
    icon: Heart,
    title: 'Compassion First',
    description: 'We understand the emotional and physical challenges of cancer treatment. Every interaction is guided by empathy and care.',
  },
  {
    icon: Shield,
    title: 'Safety & Reliability',
    description: 'Licensed, insured, and background-checked drivers. We\'re always on time because we know your appointments can\'t wait.',
  },
  {
    icon: Clock,
    title: 'Patient-Centered Service',
    description: 'We wait as long as your treatment takes. Our schedule revolves around your needs, not the other way around.',
  },
  {
    icon: Users,
    title: 'Accessibility',
    description: 'Available 7 days a week with wheelchair-accessible options. We serve patients that other services can\'t.',
  },
]

const credentials = [
  'BC Passenger Transportation Licence',
  'Class 4 Licensed Drivers',
  'Vulnerable Sector Police Checks',
  'ICBC Commercial Insurance',
  'First Aid Certified',
]

export default function AboutPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Your journey is our mission
          </h1>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            {COMPANY.name} was founded on a simple belief: cancer patients deserve dedicated,
            compassionate transportation that works around their treatment schedule—not the other way around.
          </p>
        </div>

        {/* Story */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Why we started</h2>
            <div className="mt-6 space-y-4 text-gray-600">
              <p>
                We saw a gap in Vancouver's transportation options. Volunteer driver programs
                couldn't meet demand, didn't operate on weekends, and couldn't accommodate
                wheelchair users. Traditional rideshares didn't understand cancer patients' needs.
              </p>
              <p>
                Patients were missing treatments because they couldn't find reliable transportation.
                Family members were taking time off work. Some patients were spending hundreds of
                dollars on taxis over the course of their treatment.
              </p>
              <p>
                We created CareRide Vancouver to fill this gap. A service designed specifically
                for cancer patients, with drivers who understand the journey you're on and the
                care you deserve.
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8 lg:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-full bg-primary-500 flex items-center justify-center">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary-900">Our Promise</p>
              </div>
            </div>
            <blockquote className="text-lg text-primary-800 italic">
              "We'll be there when you need us—on time, every time. We'll wait as long as your
              treatment takes. We'll treat you with the dignity and compassion you deserve."
            </blockquote>
          </div>
        </div>

        {/* Values */}
        <div className="mt-24">
          <h2 className="text-3xl font-bold text-gray-900 text-center">Our values</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto h-14 w-14 rounded-xl bg-primary-100 flex items-center justify-center">
                  <value.icon className="h-7 w-7 text-primary-600" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{value.title}</h3>
                <p className="mt-2 text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Credentials */}
        <div className="mt-24 bg-gray-50 rounded-2xl p-8 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Award className="h-8 w-8 text-primary-600" />
                <h2 className="text-2xl font-bold text-gray-900">Licensed & Certified</h2>
              </div>
              <p className="text-gray-600 mb-6">
                We meet all BC regulatory requirements for passenger transportation services.
                Our drivers undergo thorough background checks and ongoing training.
              </p>
              <ul className="space-y-3">
                {credentials.map((credential) => (
                  <li key={credential} className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{credential}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-6 w-6 text-primary-600" />
                <h3 className="text-lg font-semibold text-gray-900">Service Area</h3>
              </div>
              <p className="text-gray-600 mb-4">
                We proudly serve patients throughout Greater Vancouver and Fraser Valley:
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                <span>• Vancouver</span>
                <span>• Burnaby</span>
                <span>• New Westminster</span>
                <span>• Richmond</span>
                <span>• North Vancouver</span>
                <span>• Coquitlam</span>
                <span>• Surrey</span>
                <span>• Langley</span>
                <span>• Delta</span>
                <span>• White Rock</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Let us support your journey
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Whether you're starting treatment or already on your journey, we're here to help.
            Book your first ride or contact us with questions.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/book">
              <Button size="lg">Book Your Ride</Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">Contact Us</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
