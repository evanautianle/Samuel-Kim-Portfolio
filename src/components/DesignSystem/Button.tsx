import React from 'react'
import { cn } from '@/utilities/ui'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) => {
  const baseClasses = 'font-label font-medium transition-all duration-normal inline-flex items-center justify-center'

  const sizeClasses: Record<string, string> = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  const variantClasses: Record<string, string> = {
    primary: 'bg-accent text-background hover:bg-opacity-90 active:bg-opacity-80',
    secondary: 'bg-background-secondary text-text border border-border hover:border-accent',
    accent: 'bg-accent text-background font-bold hover:shadow-lg',
    ghost: 'text-text hover:text-accent hover:bg-background-secondary',
  }

  return (
    <button
      className={cn(baseClasses, sizeClasses[size], variantClasses[variant], className)}
      {...props}
    >
      {children}
    </button>
  )
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary'
  children: React.ReactNode
}

export const TextLink: React.FC<LinkProps> = ({
  variant = 'primary',
  className,
  children,
  ...props
}) => {
  const baseClasses = 'font-body transition-colors duration-normal'

  const variantClasses: Record<string, string> = {
    primary: 'text-accent hover:text-accent/80 underline',
    secondary: 'text-text-secondary hover:text-accent',
  }

  return (
    <a className={cn(baseClasses, variantClasses[variant], className)} {...props}>
      {children}
    </a>
  )
}
