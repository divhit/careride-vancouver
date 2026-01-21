import { Metadata } from 'next'
import Link from 'next/link'
import { LoginForm } from '@/components/auth/login-form'

export const metadata: Metadata = {
  title: 'Login | CareRide Vancouver',
  description: 'Log in to your CareRide Vancouver patient account.',
}

export default function LoginPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-gray-900">
        Welcome back
      </h2>
      <p className="mt-2 text-center text-sm text-gray-600">
        Sign in to manage your bookings
      </p>

      <div className="mt-8">
        <LoginForm />
      </div>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">New to CareRide?</span>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/signup"
            className="text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  )
}
