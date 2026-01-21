import { Metadata } from 'next'
import { ProfileForm } from '@/components/booking/profile-form'

export const metadata: Metadata = {
  title: 'My Profile | CareRide Vancouver',
  description: 'Update your profile and preferences.',
}

export default function ProfilePage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="mt-2 text-gray-600">
          Update your contact information and preferences.
        </p>
      </div>

      <ProfileForm />
    </div>
  )
}
