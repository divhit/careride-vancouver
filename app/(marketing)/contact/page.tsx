import { Metadata } from 'next'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui'
import { ContactForm } from '@/components/marketing/contact-form'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { COMPANY } from '@/lib/utils/constants'

export const metadata: Metadata = {
  title: 'Contact Us | CareRide Vancouver',
  description: 'Get in touch with CareRide Vancouver. Questions about our cancer patient transportation service? We\'re here to help.',
}

export default function ContactPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Get in touch
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            Have questions about our service? Need help booking a ride? We're here to help.
            Reach out by phone, email, or use the form below.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-3">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center">
                    <Phone className="h-5 w-5 text-primary-600" />
                  </div>
                  <CardTitle className="text-lg">Phone</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="text-lg font-medium text-primary-600 hover:text-primary-700"
                >
                  {COMPANY.phone}
                </a>
                <p className="mt-1 text-sm text-gray-500">
                  For immediate booking or urgent inquiries
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-primary-600" />
                  </div>
                  <CardTitle className="text-lg">Email</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-lg font-medium text-primary-600 hover:text-primary-700"
                >
                  {COMPANY.email}
                </a>
                <p className="mt-1 text-sm text-gray-500">
                  We respond within 24 hours
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-primary-600" />
                  </div>
                  <CardTitle className="text-lg">Hours</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  <p className="text-gray-700">
                    <span className="font-medium">Mon-Fri:</span> {COMPANY.hours.weekdays}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Sat-Sun:</span> {COMPANY.hours.weekends}
                  </p>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Service available 7 days a week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary-600" />
                  </div>
                  <CardTitle className="text-lg">Service Area</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">Greater Vancouver & Fraser Valley</p>
                <p className="mt-1 text-sm text-gray-500">
                  Vancouver, Burnaby, Surrey, Richmond, and surrounding areas
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-6 lg:p-8">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-2xl">Send us a message</CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Link */}
        <div className="mt-16 text-center bg-gray-50 rounded-2xl p-8">
          <h2 className="text-xl font-semibold text-gray-900">Looking for answers?</h2>
          <p className="mt-2 text-gray-600">
            Check our frequently asked questions for quick answers to common inquiries.
          </p>
          <a
            href="/faq"
            className="mt-4 inline-block text-primary-600 font-medium hover:text-primary-700"
          >
            View FAQ →
          </a>
        </div>
      </div>
    </div>
  )
}
