import { Metadata } from 'next'
import Link from 'next/link'
import { Button, Card, CardContent, Badge } from '@/components/ui'
import { Calendar, Clock, MapPin, Plus } from 'lucide-react'

export const metadata: Metadata = {
  title: 'My Trips | CareRide Vancouver',
  description: 'View your trip history and upcoming rides.',
}

// Mock data - in production, this would come from Supabase
const trips = [
  {
    id: '1',
    date: '2026-01-20',
    time: '09:00',
    destination: 'BC Cancer - Vancouver Centre',
    pickupAddress: '123 Main St, Vancouver',
    status: 'confirmed',
    zone: 1,
    price: 55,
  },
  {
    id: '2',
    date: '2026-01-22',
    time: '10:30',
    destination: 'BC Cancer - Vancouver Centre',
    pickupAddress: '123 Main St, Vancouver',
    status: 'pending',
    zone: 1,
    price: 55,
  },
  {
    id: '3',
    date: '2026-01-15',
    time: '09:00',
    destination: 'BC Cancer - Vancouver Centre',
    pickupAddress: '123 Main St, Vancouver',
    status: 'completed',
    zone: 1,
    price: 55,
  },
  {
    id: '4',
    date: '2026-01-13',
    time: '14:00',
    destination: 'BC Cancer - Vancouver Centre',
    pickupAddress: '123 Main St, Vancouver',
    status: 'completed',
    zone: 1,
    price: 55,
  },
  {
    id: '5',
    date: '2026-01-10',
    time: '09:00',
    destination: 'BC Cancer - Vancouver Centre',
    pickupAddress: '123 Main St, Vancouver',
    status: 'cancelled',
    zone: 1,
    price: 55,
  },
]

function getStatusBadge(status: string) {
  switch (status) {
    case 'confirmed':
      return <Badge variant="success">Confirmed</Badge>
    case 'pending':
      return <Badge variant="warning">Pending</Badge>
    case 'completed':
      return <Badge variant="secondary">Completed</Badge>
    case 'cancelled':
      return <Badge variant="destructive">Cancelled</Badge>
    default:
      return <Badge>{status}</Badge>
  }
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-CA', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatTime(timeStr: string) {
  const [hours, minutes] = timeStr.split(':')
  const hour = parseInt(hours)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const hour12 = hour % 12 || 12
  return `${hour12}:${minutes} ${ampm}`
}

export default function TripsPage() {
  const upcomingTrips = trips.filter(t => ['confirmed', 'pending'].includes(t.status))
  const pastTrips = trips.filter(t => ['completed', 'cancelled'].includes(t.status))

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Trips</h1>
          <p className="text-gray-600">View and manage all your rides.</p>
        </div>
        <Link href="/book">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Book a Ride
          </Button>
        </Link>
      </div>

      {/* Upcoming Trips */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Trips</h2>
        {upcomingTrips.length > 0 ? (
          <div className="space-y-4">
            {upcomingTrips.map((trip) => (
              <Card key={trip.id} className="hover:shadow-md transition-shadow">
                <CardContent className="py-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-2 text-gray-900">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">{formatDate(trip.date)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span>{formatTime(trip.time)}</span>
                        </div>
                        {getStatusBadge(trip.status)}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span>{trip.destination}</span>
                      </div>
                      <div className="text-sm text-gray-500">
                        Pickup: {trip.pickupAddress}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        Reschedule
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-gray-50">
            <CardContent className="py-8 text-center">
              <p className="text-gray-500 mb-4">No upcoming trips</p>
              <Link href="/book">
                <Button>Book a Ride</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Past Trips */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Past Trips</h2>
        {pastTrips.length > 0 ? (
          <div className="space-y-2">
            {pastTrips.map((trip) => (
              <div
                key={trip.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 py-3 px-4 bg-white rounded-lg border"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <span className="text-gray-600">{formatDate(trip.date)}</span>
                  <span className="hidden sm:inline text-gray-400">•</span>
                  <span className="text-gray-900">{trip.destination}</span>
                </div>
                <div className="flex items-center gap-4">
                  {getStatusBadge(trip.status)}
                  {trip.status === 'completed' && (
                    <Button variant="link" size="sm" className="text-primary-600">
                      Leave Feedback
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm">No past trips</p>
        )}
      </div>
    </div>
  )
}
