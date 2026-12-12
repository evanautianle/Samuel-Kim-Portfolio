import React from 'react'
import Link from 'next/link'
import { cn } from '@/utilities/ui'

export interface ProjectCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  category: string
  thumbnail?: string
  year?: number
  href?: string
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  category,
  thumbnail,
  year,
  href,
  className,
  ...props
}) => {
  const content = (
    <>
      <div className="relative overflow-hidden rounded-lg bg-background-secondary mb-4">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            className="w-full aspect-video object-cover transition-transform duration-normal group-hover:scale-105"
          />
        ) : (
          <div className="w-full aspect-video bg-gradient-dark flex items-center justify-center">
            <span className="text-text-secondary">No image</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-normal" />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-heading text-lg text-foreground group-hover:text-[#B78A63] transition-colors duration-normal">
            {title}
          </h3>
          {year != null && <span className="text-muted-foreground text-sm font-label">{year}</span>}
        </div>
        <p className="text-muted-foreground text-sm font-label uppercase tracking-wide">{category}</p>
      </div>
    </>
  )

  const isExternalLink = href && (href.startsWith('http://') || href.startsWith('https://'))

  return (
    <div className={cn('group', className)} {...props}>
      {href ? (
        isExternalLink ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B78A63]"
          >
            {content}
          </a>
        ) : (
          <Link href={href} className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B78A63]">
            {content}
          </Link>
        )
      ) : content}
    </div>
  )
}

interface TimelineItemProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  organisation: string
  startDate: string
  endDate?: string
  current?: boolean
  description?: string
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  title,
  organisation,
  startDate,
  endDate,
  current = false,
  description,
  className,
  ...props
}) => {
  return (
    <div className={cn('relative pl-8 pb-8 border-l border-border', className)} {...props}>
      <div className="absolute left-[-7px] top-0 w-3 h-3 rounded-full bg-accent" />
      <div className="space-y-2">
        <h3 className="font-heading text-lg text-foreground">{title}</h3>
        <p className="font-label text-sm text-muted-foreground">
          {organisation}
          {current && <span className="ml-2">• Current</span>}
        </p>
        <p className="font-label text-xs text-muted-foreground">
          {startDate}
          {endDate && ` – ${endDate}`}
        </p>
        {description && <p className="font-body text-base text-foreground mt-2">{description}</p>}
      </div>
    </div>
  )
}

interface AwardBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  awardName: string
  festival: string
  year: number
  type: 'selection' | 'nomination' | 'winner' | 'achievement'
}

export const AwardBadge: React.FC<AwardBadgeProps> = ({
  awardName,
  festival,
  year,
  type,
  className,
  ...props
}) => {
  const typeColors: Record<string, string> = {
    selection: 'bg-background-secondary text-text',
    nomination: 'bg-background-secondary border border-accent text-accent',
    winner: 'bg-accent text-background',
    achievement: 'bg-background-secondary text-accent',
  }

  return (
    <div className={cn('rounded-lg p-4', typeColors[type], className)} {...props}>
      <p className="font-heading text-sm font-bold text-text">{awardName}</p>
      <p className="font-label text-xs mt-1">{festival}</p>
      <p className="font-label text-xs mt-0.5 opacity-75">{year}</p>
    </div>
  )
}

interface ContactFormProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  onSubmit: (data: ContactFormData) => void
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export const ContactForm: React.FC<ContactFormProps> = ({ onSubmit, ...props }) => {
  const [formData, setFormData] = React.useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit} {...props}>
      <div>
        <label htmlFor="name" className="font-label text-sm text-text-secondary uppercase block mb-2">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2.5 bg-background-secondary text-text border border-border rounded-lg focus:outline-none focus:border-accent transition-colors duration-normal"
        />
      </div>

      <div>
        <label htmlFor="email" className="font-label text-sm text-text-secondary uppercase block mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2.5 bg-background-secondary text-text border border-border rounded-lg focus:outline-none focus:border-accent transition-colors duration-normal"
        />
      </div>

      <div>
        <label htmlFor="subject" className="font-label text-sm text-text-secondary uppercase block mb-2">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full px-4 py-2.5 bg-background-secondary text-text border border-border rounded-lg focus:outline-none focus:border-accent transition-colors duration-normal"
        />
      </div>

      <div>
        <label htmlFor="message" className="font-label text-sm text-text-secondary uppercase block mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          className="w-full px-4 py-2.5 bg-background-secondary text-text border border-border rounded-lg focus:outline-none focus:border-accent transition-colors duration-normal resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full px-4 py-2.5 bg-accent text-background font-label font-bold rounded-lg hover:bg-opacity-90 transition-all duration-normal"
      >
        Send Message
      </button>
    </form>
  )
}
