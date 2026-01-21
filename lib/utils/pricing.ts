export const PRICING = {
  zones: {
    1: { name: 'Zone 1 (0-15km)', price: 195, description: 'Vancouver, Burnaby, New Westminster' },
    2: { name: 'Zone 2 (15-30km)', price: 265, description: 'Richmond, North Vancouver, Coquitlam' },
    3: { name: 'Zone 3 (30-50km)', price: 345, description: 'Surrey, Langley, Delta, White Rock' },
  },
  packages: {
    weekly: { trips: 5, discount: 0.10, name: 'Weekly Package (5 trips)' },
    monthly: { trips: 20, discount: 0.15, name: 'Monthly Package (20 trips)' },
  },
  // Launch promotion for customer acquisition
  launchPromo: {
    discountPercent: 0.20,
    code: 'WELCOME20',
    name: '20% Off - New Patient Special',
    validUntil: '2026-06-30',
  },
} as const

export type Zone = keyof typeof PRICING.zones
export type PackageType = keyof typeof PRICING.packages

export function calculateTripPrice(zone: Zone): number {
  return PRICING.zones[zone].price
}

export function calculatePackagePrice(zone: Zone, packageType: PackageType): number {
  const tripPrice = PRICING.zones[zone].price
  const pkg = PRICING.packages[packageType]
  const totalBeforeDiscount = tripPrice * pkg.trips
  return totalBeforeDiscount * (1 - pkg.discount)
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(amount)
}
