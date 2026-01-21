import { Metadata } from 'next'
import Link from 'next/link'
import { Button, Card, CardHeader, CardTitle, CardContent, Badge } from '@/components/ui'
import { Calendar, Clock, MapPin, Plus, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Dashboard | CareRide Vancouver',
  description: 'View and manage your upcoming rides.',
}

// Mock data - in production, this would come from Supabase
const upcomingTrips = [
  {
    id: '1',
    date: '2026-01-20',
    time: '09:00',
    destination: 'BC Cancer - Vancouver Centre',
    status: 'confirmed',
    zone: 1,
  },
  {
    id: '2',
    date: '2026-01-22',
    time: '10:30',
    destination: 'BC Cancer - Vancouver Centre',
    status: 'pending',
    zone: 1,
  },
]

const recentTrips = [
  {
    id: '3',
    date: '2026-01-15',
    destination: 'BC Cancer - Vancouver Centre',
    status: 'completed',
  },
  {
    id: '4',
    date: '2026-01-13',
    destination: 'BC Cancer - Vancouver Centre',
    status: 'completed',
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
  })
}

export default function DashboardPage() {
  const hasActivePackage = false // In production, check from database

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back!</h1>
          <p className="text-gray-600">Here's an overview of your upcoming rides.</p>
        </div>
        <Link href="/book">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Book a Ride
          </Button>
        </Link>
      </div>

      {/* Package Status */}
      {hasActivePackage ? (
        <Card className="bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-primary-900">Weekly Package Active</p>
                <p className="text-sm text-primary-700">3 trips remaining</p>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-gray-50 border-dashed">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-700">No active package</p>
                <p className="text-sm text-gray-500">Save up to 20% with a package deal</p>
              </div>
              <Link href="/pricing">
                <Button variant="outline" size="sm">View Packages</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upcoming Trips */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Upcoming Trips</h2>
          <Link href="/trips" className="text-sm text-primary-600 hover:text-primary-700">
            View all →
          </Link>
        </div>

        {upcomingTrips.length > 0 ? (
          <div className="space-y-4">
            {upcomingTrips.map((trip) => (
              <Card key={trip.id} className="hover:shadow-md transition-shadow">
                <CardContent className="py-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-gray-900">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">{formatDate(trip.date)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span>{trip.time}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span>{trip.destination}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {getStatusBadge(trip.status)}
                      <Link href={`/trips/${trip.id}`}>
                        <Button variant="ghost" size="icon">
                          <ChevronRight className="h-5 w-5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-gray-50">
            <CardContent className="py-8 text-center">
              <p className="text-gray-500 mb-4">No upcoming trips scheduled</p>
              <Link href="/book">
                <Button>Book Your First Ride</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Recent Trips */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Trips</h2>
        </div>

        {recentTrips.length > 0 ? (
          <div className="space-y-2">
            {recentTrips.map((trip) => (
              <div
                key={trip.id}
                className="flex items-center justify-between py-3 px-4 bg-white rounded-lg border"
              >
                <div className="flex items-center gap-4">
                  <span className="text-gray-600">{formatDate(trip.date)}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-900">{trip.destination}</span>
                </div>
                <div className="flex items-center gap-4">
                  {getStatusBadge(trip.status)}
                  <Link href={`/trips/${trip.id}`} className="text-primary-600 text-sm hover:underline">
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm">No recent trips</p>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link href="/book">
          <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardContent className="py-6 text-center">
              <Plus className="h-8 w-8 text-primary-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Book a Ride</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/trips">
          <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardContent className="py-6 text-center">
              <Calendar className="h-8 w-8 text-primary-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">View All Trips</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/profile">
          <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardContent className="py-6 text-center">
              <MapPin className="h-8 w-8 text-primary-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Update Profile</p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}
