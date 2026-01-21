import { Metadata } from 'next'
import Link from 'next/link'
import { SignupForm } from '@/components/auth/signup-form'

export const metadata: Metadata = {
  title: 'Create Account | CareRide Vancouver',
  description: 'Create a CareRide Vancouver patient account to book rides.',
}

export default function SignupPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-gray-900">
        Create your account
      </h2>
      <p className="mt-2 text-center text-sm text-gray-600">
        Sign up to book rides and manage your appointments
      </p>

      <div className="mt-8">
        <SignupForm />
      </div>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Already have an account?</span>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/login"
            className="text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            Sign in instead
          </Link>
        </div>
      </div>
    </div>
  )
}
