import { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Select } from '@/components/ui'
import { formatCurrency } from '@/lib/utils/pricing'
import { Calendar, Clock, MapPin, User, Car, Filter, Plus, Search } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Trip Management | CareRide Vancouver Admin',
  description: 'Manage all trips and assign drivers.',
}

// Mock data
const trips = [
  {
    id: '1',
    date: '2026-01-20',
    time: '09:00',
    patientName: 'Margaret Thompson',
    patientPhone: '(604) 555-0001',
    pickupAddress: '123 Main St, Vancouver',
    destination: 'BC Cancer - Vancouver Centre',
    status: 'in_progress',
    driver: 'John Smith',
    driverId: 'd1',
    zone: 1,
    price: 55,
  },
  {
    id: '2',
    date: '2026-01-20',
    time: '10:30',
    patientName: 'Robert Kim',
    patientPhone: '(604) 555-0002',
    pickupAddress: '456 Oak Ave, Burnaby',
    destination: 'BC Cancer - Vancouver Centre',
    status: 'confirmed',
    driver: 'Jane Doe',
    driverId: 'd2',
    zone: 1,
    price: 55,
  },
  {
    id: '3',
    date: '2026-01-20',
    time: '11:00',
    patientName: 'Susan Lee',
    patientPhone: '(604) 555-0003',
    pickupAddress: '789 Pine St, Richmond',
    destination: 'BC Cancer - Surrey',
    status: 'pending',
    driver: null,
    driverId: null,
    zone: 2,
    price: 80,
  },
  {
    id: '4',
    date: '2026-01-20',
    time: '14:00',
    patientName: 'David Chen',
    patientPhone: '(604) 555-0004',
    pickupAddress: '321 Elm St, Vancouver',
    destination: 'VGH',
    status: 'confirmed',
    driver: 'John Smith',
    driverId: 'd1',
    zone: 1,
    price: 55,
  },
  {
    id: '5',
    date: '2026-01-21',
    time: '09:00',
    patientName: 'Margaret Thompson',
    patientPhone: '(604) 555-0001',
    pickupAddress: '123 Main St, Vancouver',
    destination: 'BC Cancer - Vancouver Centre',
    status: 'confirmed',
    driver: 'John Smith',
    driverId: 'd1',
    zone: 1,
    price: 55,
  },
]

const statusOptions = [
  { value: 'all', label: 'All Statuses' },
  { value: 'pending', label: 'Pending Assignment' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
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

export default function TripsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Trip Management</h1>
          <p className="text-gray-600">View and manage all scheduled trips.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Trip
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by patient name..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <input
                type="date"
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                defaultValue="2026-01-20"
              />
              <select className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Trips List */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date/Time
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Patient
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Destination
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Driver
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {trips.map((trip) => (
                  <tr key={trip.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{formatDate(trip.date)}</div>
                      <div className="text-sm text-gray-500">{trip.time}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm font-medium text-gray-900">{trip.patientName}</div>
                      <div className="text-sm text-gray-500">{trip.patientPhone}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900">{trip.destination}</div>
                      <div className="text-sm text-gray-500 truncate max-w-[200px]">{trip.pickupAddress}</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      {trip.driver ? (
                        <div className="flex items-center gap-2">
                          <Car className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{trip.driver}</span>
                        </div>
                      ) : (
                        <Button variant="outline" size="sm">
                          Assign Driver
                        </Button>
                      )}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      {getStatusBadge(trip.status)}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(trip.price)}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-right text-sm">
                      <Button variant="ghost" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        Cancel
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing 1-{trips.length} of {trips.length} trips
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled>
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
