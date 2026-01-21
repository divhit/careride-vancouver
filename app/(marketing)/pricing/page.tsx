import { Metadata } from 'next'
import Link from 'next/link'
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Badge } from '@/components/ui'
import { PRICING, formatCurrency, calculatePackagePrice, type Zone } from '@/lib/utils/pricing'
import { Check, MapPin, Percent } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Pricing | CareRide Vancouver',
  description: 'Transparent, flat-rate pricing for cancer patient transportation in Greater Vancouver. Zone-based pricing with package discounts available.',
}

export default function PricingPage() {
  const zones = Object.entries(PRICING.zones) as Array<[string, { name: string; price: number; description: string }]>
  const packages = Object.entries(PRICING.packages)

  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            Every trip includes round-trip service (pickup, wait during treatment, and return home).
            No hidden fees, no surge pricing—just reliable, compassionate service.
          </p>
        </div>

        {/* Zone Pricing */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Single Trip Pricing by Zone
          </h2>
          <div className="grid gap-8 lg:grid-cols-3">
            {zones.map(([zone, details]) => (
              <Card key={zone} className={zone === '2' ? 'border-primary-300 shadow-lg relative' : ''}>
                {zone === '2' && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary-600 text-white">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary-600" />
                    <CardTitle>{details.name}</CardTitle>
                  </div>
                  <CardDescription>{details.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline">
                    <span className="text-5xl font-bold text-gray-900">
                      {formatCurrency(details.price)}
                    </span>
                    <span className="ml-2 text-gray-500">/round trip</span>
                  </div>
                  <ul className="mt-8 space-y-4">
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">Door-to-door pickup at your home</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">Driver waits during treatment (up to 4 hours)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">Safe return home after treatment</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">Assistance to and from the vehicle</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">Confirmation call the day before</span>
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href="/book" className="w-full">
                    <Button className="w-full" size="lg" variant={zone === '2' ? 'default' : 'outline'}>
                      Book Now
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Package Pricing */}
        <div className="mt-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Percent className="h-6 w-6 text-primary-600" />
              <h2 className="text-2xl font-bold text-gray-900">
                Save with Packages
              </h2>
            </div>
            <p className="text-gray-600">
              For patients with regular treatment schedules, our packages offer significant savings.
              Packages can be used for any zone and don't expire during your treatment period.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 max-w-4xl mx-auto">
            {packages.map(([type, pkg]) => (
              <Card key={type} className="bg-gradient-to-br from-primary-50 to-white">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{pkg.name}</CardTitle>
                    <Badge variant="success">{Math.round(pkg.discount * 100)}% OFF</Badge>
                  </div>
                  <CardDescription>
                    {pkg.trips} trips at a discounted rate
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {zones.map(([zone, details]) => {
                      const packagePrice = calculatePackagePrice(Number(zone) as Zone, type as keyof typeof PRICING.packages)
                      const regularPrice = details.price * pkg.trips
                      const savings = regularPrice - packagePrice

                      return (
                        <div key={zone} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                          <span className="text-gray-700">{details.name}</span>
                          <div className="text-right">
                            <span className="font-semibold text-gray-900">{formatCurrency(packagePrice)}</span>
                            <span className="ml-2 text-sm text-green-600">(Save {formatCurrency(savings)})</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href="/book" className="w-full">
                    <Button className="w-full" variant="outline">
                      Purchase Package
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-24 bg-gray-50 rounded-2xl p-8 lg:p-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Pricing FAQ
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">What if my treatment takes longer than 4 hours?</h3>
              <p className="text-gray-600">
                We understand treatments can vary. Additional wait time beyond 4 hours is charged at $15/hour.
                Let us know in advance if you expect a longer appointment.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">How do I know which zone I'm in?</h3>
              <p className="text-gray-600">
                Zones are based on distance from your treatment center. When you book, we'll automatically
                calculate your zone based on your pickup address.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">What's your cancellation policy?</h3>
              <p className="text-gray-600">
                Cancel up to 24 hours before your appointment for a full refund. Cancellations within
                24 hours are charged 50% of the trip cost. Package trips can be rescheduled.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Do you offer financial assistance?</h3>
              <p className="text-gray-600">
                We're committed to accessibility. If cost is a barrier to your treatment, please
                contact us to discuss options. We work with some cancer support organizations.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to book?
          </h2>
          <p className="text-gray-600 mb-8">
            Questions about pricing? Call us and we'll help you find the best option for your needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/book">
              <Button size="lg">Book Your Ride</Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">Contact Us</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
