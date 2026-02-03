import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '../../lib/utils'

export type ButtonVariant = 'default' | 'destructive' | 'outline' | 'ghost'
export type ButtonSize = 'default' | 'sm' | 'lg'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantClasses: Record<ButtonVariant, string> = {
  default: 'bg-primary text-white hover:opacity-95',
  destructive: 'bg-red-600 text-white',
  outline: 'border border-input bg-white',
  ghost: 'bg-transparent',
}

const sizeClasses: Record<ButtonSize, string> = {
  default: 'h-10 px-4 py-2',
  sm: 'h-9 px-3',
  lg: 'h-11 px-8',
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild = false, ...props }, ref) => {
    const Comp: any = asChild ? Slot : 'button'
    const classes = cn(
      'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none',
      variantClasses[variant],
      sizeClasses[size],
      className
    )
    return <Comp className={classes} ref={ref as any} {...props} />
  }
)

Button.displayName = 'Button'

export { Button }
