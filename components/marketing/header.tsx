'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from '@/components/ui'
import { COMPANY, NAVIGATION } from '@/lib/utils/constants'
import { cn } from '@/lib/utils/cn'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-soft border-b border-cream-200'
          : 'bg-transparent'
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5 group">
            <span className="text-xl font-display font-bold text-forest-900 group-hover:text-forest-700 transition-colors">
              {COMPANY.name}
            </span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-xl p-2.5 text-forest-700 hover:bg-forest-50 transition-colors"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop navigation */}
        <div className="hidden lg:flex lg:gap-x-1">
          {NAVIGATION.marketing.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="px-4 py-2 text-sm font-medium text-forest-700 hover:text-forest-900 hover:bg-forest-50 rounded-lg transition-all"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4 items-center">
          <a
            href={`tel:${COMPANY.phone}`}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-forest-700 hover:text-forest-900 hover:bg-forest-50 rounded-lg transition-all"
          >
            <Phone className="h-4 w-4" />
            {COMPANY.phone}
          </a>
          <Link href="/book">
            <Button>Book a Ride</Button>
          </Link>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={cn('lg:hidden', mobileMenuOpen ? 'block' : 'hidden')}>
        <div className="fixed inset-0 z-50 bg-forest-900/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
        <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm shadow-soft-xl">
          <div className="flex items-center justify-between">
            <Link href="/" className="-m-1.5 p-1.5" onClick={() => setMobileMenuOpen(false)}>
              <span className="text-xl font-display font-bold text-forest-900">{COMPANY.name}</span>
            </Link>
            <button
              type="button"
              className="-m-2.5 rounded-xl p-2.5 text-forest-700 hover:bg-forest-50 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-8 flow-root">
            <div className="-my-6 divide-y divide-cream-200">
              <div className="space-y-1 py-6">
                {NAVIGATION.marketing.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-forest-900 hover:bg-forest-50 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="py-6 space-y-4">
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-forest-900 hover:bg-forest-50 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-100">
                    <Phone className="h-5 w-5 text-forest-600" />
                  </div>
                  {COMPANY.phone}
                </a>
                <Link href="/book" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full" size="lg">Book a Ride</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
