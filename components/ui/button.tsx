import * as React from 'react'
import { cn } from '@/lib/utils/cn'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild = false, ...props }, ref) => {
    const baseStyles = `
      inline-flex items-center justify-center whitespace-nowrap rounded-xl font-medium
      transition-all duration-300 ease-out
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-500 focus-visible:ring-offset-2
      disabled:pointer-events-none disabled:opacity-50
      active:scale-[0.98]
    `

    const variants = {
      default: `
        bg-forest-900 text-white
        hover:bg-forest-800
        shadow-soft hover:shadow-soft-lg
        border border-forest-800
      `,
      secondary: `
        bg-sage-100 text-forest-900
        hover:bg-sage-200
        border border-sage-200
      `,
      outline: `
        border-2 border-forest-200 bg-white
        hover:bg-forest-50 hover:border-forest-300
        text-forest-800
      `,
      ghost: `
        hover:bg-forest-50
        text-forest-700 hover:text-forest-900
      `,
      destructive: `
        bg-red-600 text-white
        hover:bg-red-700
        shadow-soft
      `,
      link: `
        text-forest-700
        underline-offset-4 hover:underline
        hover:text-forest-900
        p-0 h-auto
      `,
    }

    const sizes = {
      default: 'h-11 px-5 py-2.5 text-sm',
      sm: 'h-9 px-4 text-sm',
      lg: 'h-14 px-8 text-base font-semibold',
      icon: 'h-11 w-11',
    }

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
