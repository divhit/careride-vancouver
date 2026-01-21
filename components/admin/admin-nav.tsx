'use client'

import { Button } from '@/components/ui'
import { Bell, User, LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export function AdminNav() {
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white hover:bg-gray-800">
        <Bell className="h-5 w-5" />
      </Button>
      <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white hover:bg-gray-800">
        <User className="h-5 w-5" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="text-gray-300 hover:text-white hover:bg-gray-800"
        onClick={handleSignOut}
      >
        <LogOut className="h-5 w-5" />
      </Button>
    </div>
  )
}
