'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, Textarea, Card, CardHeader, CardTitle, CardContent } from '@/components/ui'
import { TREATMENT_CENTERS } from '@/lib/utils/constants'
import { PRICING, formatCurrency } from '@/lib/utils/pricing'
import { Calendar, Clock, MapPin, DollarSign, Info, Tag, Check } from 'lucide-react'

const treatmentCenterOptions = TREATMENT_CENTERS.map((tc) => ({
  value: tc.id,
  label: tc.name,
}))

const timeSlots = [
  { value: '06:00', label: '6:00 AM' },
  { value: '06:30', label: '6:30 AM' },
  { value: '07:00', label: '7:00 AM' },
  { value: '07:30', label: '7:30 AM' },
  { value: '08:00', label: '8:00 AM' },
  { value: '08:30', label: '8:30 AM' },
  { value: '09:00', label: '9:00 AM' },
  { value: '09:30', label: '9:30 AM' },
  { value: '10:00', label: '10:00 AM' },
  { value: '10:30', label: '10:30 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '11:30', label: '11:30 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '12:30', label: '12:30 PM' },
  { value: '13:00', label: '1:00 PM' },
  { value: '13:30', label: '1:30 PM' },
  { value: '14:00', label: '2:00 PM' },
  { value: '14:30', label: '2:30 PM' },
  { value: '15:00', label: '3:00 PM' },
  { value: '15:30', label: '3:30 PM' },
  { value: '16:00', label: '4:00 PM' },
  { value: '16:30', label: '4:30 PM' },
  { value: '17:00', label: '5:00 PM' },
]

const zoneOptions = [
  { value: '1', label: 'Zone 1 (0-15km) - $195' },
  { value: '2', label: 'Zone 2 (15-30km) - $265' },
  { value: '3', label: 'Zone 3 (30-50km) - $345' },
]

export function BookingForm() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [formData, setFormData] = useState({
    appointmentDate: '',
    pickupTime: '',
    treatmentCenter: '',
    pickupAddress: '',
    pickupCity: '',
    zone: '1',
    wheelchairRequired: false,
    specialInstructions: '',
  })

  const selectedZonePrice = PRICING.zones[Number(formData.zone) as keyof typeof PRICING.zones]?.price || 95
  const discountAmount = promoApplied ? selectedZonePrice * PRICING.launchPromo.discountPercent : 0
  const finalPrice = selectedZonePrice - discountAmount

  function handleApplyPromo() {
    if (promoCode.toUpperCase() === PRICING.launchPromo.code) {
      setPromoApplied(true)
      setPromoError('')
    } else {
      setPromoError('Invalid promo code')
      setPromoApplied(false)
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function handleNext() {
    setStep(step + 1)
  }

  function handleBack() {
    setStep(step - 1)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    // In production, this would create the booking in Supabase
    // and redirect to Stripe for payment
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Simulate success
    router.push('/dashboard?booked=true')
  }

  // Get minimum date (tomorrow)
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  return (
    <form onSubmit={handleSubmit}>
      {/* Step 1: Date & Time */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary-600" />
              <CardTitle>When is your appointment?</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Input
              label="Appointment Date"
              name="appointmentDate"
              type="date"
              required
              min={minDate}
              value={formData.appointmentDate}
              onChange={handleChange}
            />

            <Select
              label="Pickup Time"
              name="pickupTime"
              options={timeSlots}
              placeholder="Select pickup time"
              required
              value={formData.pickupTime}
              onChange={handleChange}
            />

            <div className="bg-blue-50 rounded-lg p-4 flex gap-3">
              <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium">Scheduling tip</p>
                <p className="mt-1">
                  Select your desired pickup time. We recommend scheduling pickup
                  30-45 minutes before your appointment time to account for traffic.
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <Button type="button" onClick={handleNext}>
                Continue
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Location */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary-600" />
              <CardTitle>Where are you going?</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Select
              label="Treatment Center"
              name="treatmentCenter"
              options={treatmentCenterOptions}
              placeholder="Select your treatment center"
              required
              value={formData.treatmentCenter}
              onChange={handleChange}
            />

            <Input
              label="Pickup Address"
              name="pickupAddress"
              type="text"
              required
              placeholder="123 Main Street"
              value={formData.pickupAddress}
              onChange={handleChange}
            />

            <Input
              label="City"
              name="pickupCity"
              type="text"
              required
              placeholder="Vancouver"
              value={formData.pickupCity}
              onChange={handleChange}
            />

            <Select
              label="Your Zone (based on distance)"
              name="zone"
              options={zoneOptions}
              required
              value={formData.zone}
              onChange={handleChange}
            />

            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
              <p><strong>Zone 1:</strong> Vancouver, Burnaby, New Westminster</p>
              <p><strong>Zone 2:</strong> Richmond, North Vancouver, Coquitlam</p>
              <p><strong>Zone 3:</strong> Surrey, Langley, Delta, White Rock</p>
            </div>

            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button type="button" onClick={handleNext}>
                Continue
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Special Needs & Confirmation */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary-600" />
              <CardTitle>Review & Confirm</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <h4 className="font-medium text-gray-900">Trip Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-gray-500">Date:</span>
                <span className="text-gray-900">
                  {formData.appointmentDate ? new Date(formData.appointmentDate).toLocaleDateString('en-CA', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                  }) : '-'}
                </span>
                <span className="text-gray-500">Pickup Time:</span>
                <span className="text-gray-900">
                  {formData.pickupTime ? timeSlots.find(t => t.value === formData.pickupTime)?.label : '-'}
                </span>
                <span className="text-gray-500">Destination:</span>
                <span className="text-gray-900">
                  {formData.treatmentCenter ? treatmentCenterOptions.find(t => t.value === formData.treatmentCenter)?.label : '-'}
                </span>
                <span className="text-gray-500">Pickup:</span>
                <span className="text-gray-900">
                  {formData.pickupAddress}, {formData.pickupCity}
                </span>
              </div>
            </div>

            {/* Special Needs */}
            <div className="space-y-4">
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
                  <span className="font-medium text-gray-900">Wheelchair assistance needed</span>
                  <p className="text-gray-500">Please let us know if you use a manual or electric wheelchair</p>
                </label>
              </div>

              <Textarea
                label="Special Instructions (optional)"
                name="specialInstructions"
                placeholder="Any special requests or information we should know..."
                value={formData.specialInstructions}
                onChange={handleChange}
              />
            </div>

            {/* Promo Code */}
            <div className="border-t pt-4">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Have a promo code?</span>
              </div>
              <div className="flex gap-2">
                <Input
                  name="promoCode"
                  type="text"
                  placeholder="Enter code (e.g., WELCOME20)"
                  value={promoCode}
                  onChange={(e) => {
                    setPromoCode(e.target.value)
                    setPromoError('')
                  }}
                  disabled={promoApplied}
                  className="flex-1"
                />
                <Button
                  type="button"
                  variant={promoApplied ? 'default' : 'outline'}
                  onClick={handleApplyPromo}
                  disabled={promoApplied || !promoCode}
                >
                  {promoApplied ? <><Check className="h-4 w-4 mr-1" /> Applied</> : 'Apply'}
                </Button>
              </div>
              {promoError && (
                <p className="mt-1 text-sm text-red-600">{promoError}</p>
              )}
              {promoApplied && (
                <p className="mt-1 text-sm text-green-600">
                  {PRICING.launchPromo.name} - You save {formatCurrency(discountAmount)}!
                </p>
              )}
            </div>

            {/* Pricing */}
            <div className="border-t pt-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal (Round Trip)</span>
                  <span className="text-gray-700">{formatCurrency(selectedZonePrice)}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Promo Discount (20%)</span>
                    <span className="text-green-600">-{formatCurrency(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-lg pt-2 border-t">
                  <span className="font-medium text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-primary-600">
                    {formatCurrency(finalPrice)}
                  </span>
                </div>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Includes pickup, wait time (up to 4 hrs), and return home
              </p>
            </div>

            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Processing...' : `Pay ${formatCurrency(finalPrice)}`}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Progress Indicator */}
      <div className="mt-6 flex justify-center gap-2">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`h-2 w-8 rounded-full ${
              s === step ? 'bg-primary-600' : s < step ? 'bg-primary-200' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
    </form>
  )
}
