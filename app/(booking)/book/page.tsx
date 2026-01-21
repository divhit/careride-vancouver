import { Metadata } from 'next'
import { BookingForm } from '@/components/booking/booking-form'

export const metadata: Metadata = {
  title: 'Book a Ride | CareRide Vancouver',
  description: 'Book a ride for your cancer treatment appointment.',
}

export default function BookPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Book a Ride</h1>
        <p className="mt-2 text-gray-600">
          Schedule your transportation to and from your treatment appointment.
        </p>
      </div>

      <BookingForm />
    </div>
  )
}
