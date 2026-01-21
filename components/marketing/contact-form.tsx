'use client'

import { useState } from 'react'
import { Button, Input, Textarea, Select } from '@/components/ui'

const inquiryTypes = [
  { value: 'booking', label: 'Booking a Ride' },
  { value: 'pricing', label: 'Pricing Question' },
  { value: 'service', label: 'Service Inquiry' },
  { value: 'partnership', label: 'Partnership/Referrals' },
  { value: 'other', label: 'Other' },
]

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <div className="mx-auto h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Message Sent!</h3>
        <p className="mt-2 text-gray-600">
          Thank you for reaching out. We'll get back to you within 24 hours.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setIsSubmitted(false)}
        >
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          label="First Name"
          name="firstName"
          required
          placeholder="John"
        />
        <Input
          label="Last Name"
          name="lastName"
          required
          placeholder="Doe"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          label="Email"
          name="email"
          type="email"
          required
          placeholder="john@example.com"
        />
        <Input
          label="Phone"
          name="phone"
          type="tel"
          placeholder="(604) 555-0000"
        />
      </div>

      <Select
        label="What can we help you with?"
        name="inquiryType"
        options={inquiryTypes}
        placeholder="Select an option"
        required
      />

      <Textarea
        label="Message"
        name="message"
        required
        placeholder="Tell us how we can help you..."
        className="min-h-[150px]"
      />

      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          required
          className="mt-1 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
        />
        <label htmlFor="consent" className="text-sm text-gray-600">
          I consent to CareRide Vancouver contacting me regarding my inquiry.
          View our{' '}
          <a href="/privacy" className="text-primary-600 hover:underline">
            privacy policy
          </a>
          .
        </label>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  )
}
