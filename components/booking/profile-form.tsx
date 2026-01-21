'use client'

import { useState } from 'react'
import { Button, Input, Textarea, Select, Card, CardHeader, CardTitle, CardContent } from '@/components/ui'
import { TREATMENT_CENTERS } from '@/lib/utils/constants'
import { User, Phone, Home, Heart, Shield } from 'lucide-react'

const treatmentCenterOptions = TREATMENT_CENTERS.map((tc) => ({
  value: tc.id,
  label: tc.name,
}))

export function ProfileForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  // In production, this would be loaded from Supabase
  const [formData, setFormData] = useState({
    fullName: 'John Doe',
    email: 'john@example.com',
    phone: '(604) 555-0000',
    address: '123 Main Street',
    city: 'Vancouver',
    postalCode: 'V5K 1A1',
    emergencyContactName: 'Jane Doe',
    emergencyContactPhone: '(604) 555-0001',
    treatmentCenter: 'bc-cancer-vancouver',
    specialNeeds: '',
    wheelchairRequired: false,
  })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setIsSaved(false)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    // In production, this would update the profile in Supabase
    await new Promise(resolve => setTimeout(resolve, 1000))

    setIsLoading(false)
    setIsSaved(true)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary-600" />
            <CardTitle>Personal Information</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <Input
              label="Phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Address */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Home className="h-5 w-5 text-primary-600" />
            <CardTitle>Pickup Address</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="Street Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
            <Input
              label="Postal Code"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary-600" />
            <CardTitle>Emergency Contact</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Contact Name"
              name="emergencyContactName"
              value={formData.emergencyContactName}
              onChange={handleChange}
            />
            <Input
              label="Contact Phone"
              name="emergencyContactPhone"
              type="tel"
              value={formData.emergencyContactPhone}
              onChange={handleChange}
            />
          </div>
        </CardContent>
      </Card>

      {/* Treatment & Special Needs */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary-600" />
            <CardTitle>Treatment & Special Needs</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select
            label="Primary Treatment Center"
            name="treatmentCenter"
            options={treatmentCenterOptions}
            value={formData.treatmentCenter}
            onChange={handleChange}
          />

          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="wheelchairRequired"
              name="wheelchairRequired"
              checked={formData.wheelchairRequired}
              onChange={handleChange}
              className="mt-1 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor="wheelchairRequired" className="text-sm">
              <span className="font-medium text-gray-900">I require wheelchair assistance</span>
              <p className="text-gray-500">Select this if you use a manual or electric wheelchair</p>
            </label>
          </div>

          <Textarea
            label="Special Needs or Notes"
            name="specialNeeds"
            value={formData.specialNeeds}
            onChange={handleChange}
            placeholder="Any special requirements or information our drivers should know..."
          />
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex items-center justify-between">
        {isSaved && (
          <p className="text-sm text-green-600 flex items-center gap-2">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Profile saved successfully
          </p>
        )}
        <Button type="submit" disabled={isLoading} className="ml-auto">
          {isLoading ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  )
}
