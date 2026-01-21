import { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardContent, Badge, Button } from '@/components/ui'
import { User, Phone, Mail, Car, Calendar, AlertTriangle, Search, Plus, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Driver Management | CareRide Vancouver Admin',
  description: 'Manage driver records.',
}

// Mock data
const drivers = [
  {
    id: 'd1',
    name: 'John Smith',
    email: 'john.smith@example.com',
    phone: '(604) 555-1001',
    licenseNumber: 'DL123456',
    licenseExpiry: '2026-06-15',
    vehicle: '2022 Toyota Sienna',
    vehiclePlate: 'ABC 123',
    wheelchairAccessible: true,
    status: 'active',
    tripsThisMonth: 45,
    rating: 4.9,
  },
  {
    id: 'd2',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '(604) 555-1002',
    licenseNumber: 'DL789012',
    licenseExpiry: '2026-01-30',
    vehicle: '2021 Honda Odyssey',
    vehiclePlate: 'DEF 456',
    wheelchairAccessible: false,
    status: 'active',
    tripsThisMonth: 38,
    rating: 4.8,
  },
  {
    id: 'd3',
    name: 'Mike Johnson',
    email: 'mike.j@example.com',
    phone: '(604) 555-1003',
    licenseNumber: 'DL345678',
    licenseExpiry: '2027-03-20',
    vehicle: '2023 Chrysler Pacifica',
    vehiclePlate: 'GHI 789',
    wheelchairAccessible: true,
    status: 'on_leave',
    tripsThisMonth: 12,
    rating: 4.7,
  },
]

function getStatusBadge(status: string) {
  switch (status) {
    case 'active':
      return <Badge variant="success">Active</Badge>
    case 'on_leave':
      return <Badge variant="warning">On Leave</Badge>
    case 'inactive':
      return <Badge variant="secondary">Inactive</Badge>
    default:
      return <Badge>{status}</Badge>
  }
}

function isLicenseExpiringSoon(expiryDate: string) {
  const expiry = new Date(expiryDate)
  const today = new Date()
  const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  return daysUntilExpiry <= 30
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-CA', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function DriversPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Driver Management</h1>
          <p className="text-gray-600">View and manage driver records.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Driver
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="py-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search drivers..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Drivers List */}
      <div className="space-y-4">
        {drivers.map((driver) => (
          <Card key={driver.id} className="hover:shadow-md transition-shadow">
            <CardContent className="py-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                {/* Driver Info */}
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-full bg-primary-100 flex items-center justify-center">
                    <User className="h-7 w-7 text-primary-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-900">{driver.name}</h3>
                      {getStatusBadge(driver.status)}
                      {driver.wheelchairAccessible && (
                        <Badge variant="outline" className="text-xs">WAV</Badge>
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {driver.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {driver.email}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Vehicle & License */}
                <div className="flex flex-wrap gap-6 text-sm">
                  <div>
                    <p className="text-gray-500">Vehicle</p>
                    <p className="font-medium text-gray-900 flex items-center gap-1">
                      <Car className="h-4 w-4 text-gray-400" />
                      {driver.vehicle}
                    </p>
                    <p className="text-gray-500">{driver.vehiclePlate}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">License Expiry</p>
                    <p className={`font-medium flex items-center gap-1 ${isLicenseExpiringSoon(driver.licenseExpiry) ? 'text-yellow-600' : 'text-gray-900'}`}>
                      {isLicenseExpiringSoon(driver.licenseExpiry) && (
                        <AlertTriangle className="h-4 w-4" />
                      )}
                      {formatDate(driver.licenseExpiry)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">This Month</p>
                    <p className="font-medium text-gray-900">{driver.tripsThisMonth} trips</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Rating</p>
                    <p className="font-medium text-gray-900">{driver.rating} / 5.0</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Edit</Button>
                  <Link href={`/admin/drivers/${driver.id}`}>
                    <Button variant="ghost" size="sm">
                      View
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-gray-900">{drivers.length}</p>
            <p className="text-sm text-gray-500">Total Drivers</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-green-600">
              {drivers.filter(d => d.status === 'active').length}
            </p>
            <p className="text-sm text-gray-500">Active</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary-600">
              {drivers.filter(d => d.wheelchairAccessible).length}
            </p>
            <p className="text-sm text-gray-500">WAV Capable</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-yellow-600">
              {drivers.filter(d => isLicenseExpiringSoon(d.licenseExpiry)).length}
            </p>
            <p className="text-sm text-gray-500">License Expiring</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
