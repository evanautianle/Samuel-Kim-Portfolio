import React from 'react'
import { cn } from '@/utilities/ui'

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export const Container: React.FC<ContainerProps> = ({
  children,
  size = 'lg',
  className,
  ...props
}) => {
  const sizeClasses: Record<string, string> = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
  }

  return (
    <div className={cn('w-full mx-auto px-4 md:px-6 lg:px-8', sizeClasses[size], className)} {...props}>
      {children}
    </div>
  )
}

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  spacing?: 'compact' | 'normal' | 'spacious'
}

export const Section: React.FC<SectionProps> = ({
  children,
  spacing = 'normal',
  className,
  ...props
}) => {
  const spacingClasses: Record<string, string> = {
    compact: 'py-8 md:py-12',
    normal: 'py-12 md:py-16',
    spacious: 'py-16 md:py-24',
  }

  return (
    <section className={cn('w-full', spacingClasses[spacing], className)} {...props}>
      {children}
    </section>
  )
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  variant?: 'default' | 'outline' | 'elevated'
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className,
  ...props
}) => {
  const baseClasses = 'rounded-lg transition-all duration-normal'

  const variantClasses: Record<string, string> = {
    default: 'bg-background-secondary',
    outline: 'border border-border',
    elevated: 'bg-background-secondary shadow-lg',
  }

  return (
    <div className={cn(baseClasses, variantClasses[variant], className)} {...props}>
      {children}
    </div>
  )
}

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  cols?: 1 | 2 | 3 | 4
  gap?: 'sm' | 'md' | 'lg'
}

export const Grid: React.FC<GridProps> = ({
  children,
  cols = 1,
  gap = 'md',
  className,
  ...props
}) => {
  const colClasses: Record<number, string> = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }

  const gapClasses: Record<string, string> = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
  }

  return (
    <div className={cn('grid', colClasses[cols], gapClasses[gap], className)} {...props}>
      {children}
    </div>
  )
}

interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {}

export const Divider: React.FC<DividerProps> = ({ className, ...props }) => {
  return (
    <hr className={cn('border-t border-border w-full my-8', className)} {...props} />
  )
}
