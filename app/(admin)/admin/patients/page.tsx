import { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardContent, Badge, Button } from '@/components/ui'
import { User, Phone, MapPin, Calendar, Search, Plus, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Patient Management | CareRide Vancouver Admin',
  description: 'Manage patient records.',
}

// Mock data
const patients = [
  {
    id: 'p1',
    name: 'Margaret Thompson',
    email: 'margaret@example.com',
    phone: '(604) 555-0001',
    address: '123 Main St, Vancouver',
    treatmentCenter: 'BC Cancer - Vancouver',
    totalTrips: 24,
    lastTrip: '2026-01-20',
    status: 'active',
    hasPackage: true,
    packageTripsRemaining: 3,
  },
  {
    id: 'p2',
    name: 'Robert Kim',
    email: 'robert@example.com',
    phone: '(604) 555-0002',
    address: '456 Oak Ave, Burnaby',
    treatmentCenter: 'BC Cancer - Vancouver',
    totalTrips: 15,
    lastTrip: '2026-01-18',
    status: 'active',
    hasPackage: false,
    packageTripsRemaining: 0,
  },
  {
    id: 'p3',
    name: 'Susan Lee',
    email: 'susan@example.com',
    phone: '(604) 555-0003',
    address: '789 Pine St, Richmond',
    treatmentCenter: 'BC Cancer - Surrey',
    totalTrips: 8,
    lastTrip: '2026-01-15',
    status: 'active',
    hasPackage: true,
    packageTripsRemaining: 18,
  },
  {
    id: 'p4',
    name: 'David Chen',
    email: 'david@example.com',
    phone: '(604) 555-0004',
    address: '321 Elm St, Vancouver',
    treatmentCenter: 'VGH',
    totalTrips: 5,
    lastTrip: '2026-01-10',
    status: 'inactive',
    hasPackage: false,
    packageTripsRemaining: 0,
  },
]

export default function PatientsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patient Management</h1>
          <p className="text-gray-600">View and manage patient records.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Patient
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="py-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search patients by name, email, or phone..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Patients Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {patients.map((patient) => (
          <Card key={patient.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                    <User className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                    <p className="text-sm text-gray-500">{patient.email}</p>
                  </div>
                </div>
                <Badge variant={patient.status === 'active' ? 'success' : 'secondary'}>
                  {patient.status}
                </Badge>
              </div>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="h-4 w-4 text-gray-400" />
                  {patient.phone}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  {patient.address}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  {patient.treatmentCenter}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t flex items-center justify-between">
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-500">
                    <strong className="text-gray-900">{patient.totalTrips}</strong> trips
                  </span>
                  {patient.hasPackage && (
                    <span className="text-primary-600">
                      <strong>{patient.packageTripsRemaining}</strong> pkg trips left
                    </span>
                  )}
                </div>
                <Link href={`/admin/patients/${patient.id}`}>
                  <Button variant="ghost" size="sm">
                    View
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-3">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-gray-900">{patients.length}</p>
            <p className="text-sm text-gray-500">Total Patients</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-green-600">
              {patients.filter(p => p.status === 'active').length}
            </p>
            <p className="text-sm text-gray-500">Active</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary-600">
              {patients.filter(p => p.hasPackage).length}
            </p>
            <p className="text-sm text-gray-500">With Packages</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
