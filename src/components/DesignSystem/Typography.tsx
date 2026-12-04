import React from 'react'
import { cn } from '@/utilities/ui'

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: HeadingLevel
  children: React.ReactNode
}

export const Heading: React.FC<HeadingProps> = ({ level = 'h1', className, children, ...props }) => {
  const HeadingTag = level
  const baseClasses = 'font-heading font-bold text-text'

  const levelClasses: Record<HeadingLevel, string> = {
    h1: 'text-5xl md:text-6xl leading-tight',
    h2: 'text-4xl md:text-5xl leading-tight',
    h3: 'text-3xl md:text-4xl leading-tight',
    h4: 'text-2xl md:text-3xl',
    h5: 'text-xl md:text-2xl',
    h6: 'text-lg md:text-xl',
  }

  return (
    <HeadingTag className={cn(baseClasses, levelClasses[level], className)} {...props}>
      {children}
    </HeadingTag>
  )
}

interface ParagraphProps extends React.HTMLAttributes<HTMLParagraphElement> {
  size?: 'sm' | 'base' | 'lg'
  secondary?: boolean
  children: React.ReactNode
}

export const Paragraph: React.FC<ParagraphProps> = ({
  size = 'base',
  secondary = false,
  className,
  children,
  ...props
}) => {
  const baseClasses = 'font-body'
  const sizeClasses: Record<string, string> = {
    sm: 'text-sm leading-relaxed',
    base: 'text-base leading-relaxed',
    lg: 'text-lg leading-relaxed',
  }

  const colorClasses = secondary ? 'text-text-secondary' : 'text-text'

  return (
    <p className={cn(baseClasses, sizeClasses[size], colorClasses, className)} {...props}>
      {children}
    </p>
  )
}

interface LabelProps extends React.HTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode
}

export const Label: React.FC<LabelProps> = ({ className, children, ...props }) => {
  return (
    <label className={cn('font-label text-sm font-medium text-text-secondary uppercase', className)} {...props}>
      {children}
    </label>
  )
}

interface CaptionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
}

export const Caption: React.FC<CaptionProps> = ({ className, children, ...props }) => {
  return (
    <span className={cn('font-label text-xs text-text-secondary', className)} {...props}>
      {children}
    </span>
  )
}
