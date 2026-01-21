export const COMPANY = {
  name: 'CareRide Vancouver',
  tagline: 'Compassionate Cancer Patient Transportation',
  phone: '604-555-CARE',
  email: 'info@careridevancouver.ca',
  address: 'Vancouver, BC, Canada',
  hours: {
    weekdays: '6:00 AM - 8:00 PM',
    weekends: '7:00 AM - 6:00 PM',
  },
} as const

export const TREATMENT_CENTERS = [
  { id: 'bc-cancer-vancouver', name: 'BC Cancer - Vancouver Centre', address: '600 W 10th Ave, Vancouver' },
  { id: 'bc-cancer-surrey', name: 'BC Cancer - Surrey', address: '13750 96 Ave, Surrey' },
  { id: 'bc-cancer-abbotsford', name: 'BC Cancer - Abbotsford', address: '32900 Marshall Rd, Abbotsford' },
  { id: 'vgh', name: 'Vancouver General Hospital', address: '899 W 12th Ave, Vancouver' },
  { id: 'st-pauls', name: "St. Paul's Hospital", address: '1081 Burrard St, Vancouver' },
  { id: 'royal-columbian', name: 'Royal Columbian Hospital', address: '330 E Columbia St, New Westminster' },
  { id: 'surrey-memorial', name: 'Surrey Memorial Hospital', address: '13750 96 Ave, Surrey' },
  { id: 'other', name: 'Other (specify in notes)', address: '' },
] as const

export const SERVICE_FEATURES = [
  {
    title: 'Door-to-Door Service',
    description: 'We pick you up at your door and ensure you get inside safely after your treatment.',
    icon: 'home',
  },
  {
    title: 'We Wait With You',
    description: 'Your driver stays at the facility during your entire treatment—no rushing, no stress.',
    icon: 'clock',
  },
  {
    title: 'Weekend Availability',
    description: 'Unlike other services, we operate 7 days a week including weekends and holidays.',
    icon: 'calendar',
  },
  {
    title: 'Compassionate Care',
    description: 'Our drivers understand the needs of cancer patients and provide gentle, supportive service.',
    icon: 'heart',
  },
  {
    title: 'Reliable Scheduling',
    description: 'Radiation and chemo appointments can\'t be missed. We\'re always on time.',
    icon: 'check-circle',
  },
  {
    title: 'Wheelchair Accessible',
    description: 'We can accommodate wheelchairs including electric wheelchairs upon request.',
    icon: 'accessibility',
  },
] as const

export const NAVIGATION = {
  marketing: [
    { name: 'Home', href: '/' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'About', href: '/about' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ],
  booking: [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Book a Ride', href: '/book' },
    { name: 'My Trips', href: '/trips' },
    { name: 'Profile', href: '/profile' },
  ],
  admin: [
    { name: 'Dashboard', href: '/admin' },
    { name: 'Trips', href: '/admin/trips' },
    { name: 'Patients', href: '/admin/patients' },
    { name: 'Drivers', href: '/admin/drivers' },
    { name: 'Schedule', href: '/admin/schedule' },
    { name: 'Reports', href: '/admin/reports' },
  ],
} as const
