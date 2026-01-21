import { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '@/components/ui'
import { formatCurrency } from '@/lib/utils/pricing'
import {
  Car,
  Users,
  DollarSign,
  AlertTriangle,
  Calendar,
  Clock,
  MapPin,
  ChevronRight,
  TrendingUp,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Admin Dashboard | CareRide Vancouver',
  description: 'Manage trips, patients, and drivers.',
}

// Mock data - in production, this would come from Supabase
const stats = {
  todayTrips: 8,
  pendingTrips: 3,
  activePatients: 45,
  monthRevenue: 12450,
}

const todayTrips = [
  {
    id: '1',
    time: '09:00',
    patientName: 'Margaret Thompson',
    destination: 'BC Cancer - Vancouver',
    status: 'in_progress',
    driver: 'John Smith',
  },
  {
    id: '2',
    time: '10:30',
    patientName: 'Robert Kim',
    destination: 'BC Cancer - Vancouver',
    status: 'confirmed',
    driver: 'Jane Doe',
  },
  {
    id: '3',
    time: '11:00',
    patientName: 'Susan Lee',
    destination: 'BC Cancer - Surrey',
    status: 'pending',
    driver: null,
  },
  {
    id: '4',
    time: '14:00',
    patientName: 'David Chen',
    destination: 'VGH',
    status: 'confirmed',
    driver: 'John Smith',
  },
]

const alerts = [
  { type: 'warning', message: '3 trips need driver assignment' },
  { type: 'info', message: 'Driver license expiring: John Smith (Jan 30)' },
]

function getStatusBadge(status: string) {
  switch (status) {
    case 'in_progress':
      return <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
    case 'confirmed':
      return <Badge variant="success">Confirmed</Badge>
    case 'pending':
      return <Badge variant="warning">Needs Driver</Badge>
    case 'completed':
      return <Badge variant="secondary">Completed</Badge>
    default:
      return <Badge>{status}</Badge>
  }
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">
          Overview for {new Date().toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-2">
          {alerts.map((alert, index) => (
            <div
              key={index}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg',
                alert.type === 'warning' ? 'bg-yellow-50 text-yellow-800' : 'bg-blue-50 text-blue-800'
              )}
            >
              <AlertTriangle className="h-5 w-5" />
              <span className="text-sm font-medium">{alert.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Today's Trips</p>
                <p className="text-3xl font-bold text-gray-900">{stats.todayTrips}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                <Car className="h-6 w-6 text-primary-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Pending Assignment</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pendingTrips}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Active Patients</p>
                <p className="text-3xl font-bold text-gray-900">{stats.activePatients}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <Users className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">This Month</p>
                <p className="text-3xl font-bold text-gray-900">{formatCurrency(stats.monthRevenue)}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-primary-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Schedule */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-gray-400" />
              Today's Schedule
            </CardTitle>
            <Link href="/admin/trips">
              <Button variant="outline" size="sm">
                View All
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {todayTrips.map((trip) => (
              <div
                key={trip.id}
                className="flex items-center justify-between py-3 border-b last:border-0"
              >
                <div className="flex items-center gap-4">
                  <div className="text-center min-w-[60px]">
                    <Clock className="h-4 w-4 text-gray-400 mx-auto mb-1" />
                    <span className="text-sm font-medium text-gray-900">{trip.time}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{trip.patientName}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {trip.destination}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    {trip.driver ? (
                      <p className="text-sm text-gray-600">{trip.driver}</p>
                    ) : (
                      <p className="text-sm text-yellow-600 font-medium">Unassigned</p>
                    )}
                  </div>
                  {getStatusBadge(trip.status)}
                  <Link href={`/admin/trips/${trip.id}`}>
                    <Button variant="ghost" size="icon">
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/admin/trips?filter=pending">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6 text-center">
              <AlertTriangle className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Assign Drivers</p>
              <p className="text-sm text-gray-500">{stats.pendingTrips} trips need drivers</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/patients">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6 text-center">
              <Users className="h-8 w-8 text-primary-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Manage Patients</p>
              <p className="text-sm text-gray-500">{stats.activePatients} active patients</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/reports">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6 text-center">
              <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">View Reports</p>
              <p className="text-sm text-gray-500">Revenue & analytics</p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
