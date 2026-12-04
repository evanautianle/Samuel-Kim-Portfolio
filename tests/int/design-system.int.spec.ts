import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { ProjectGrid } from '@/components/DesignSystem/ProjectGrid'
import { ImageGallery, PDFViewer, VideoEmbed } from '@/components/DesignSystem/EmbeddedMedia'
import { SocialLinks } from '@/components/DesignSystem/SocialLinks'
import { ProjectCard } from '@/components/DesignSystem/MediaComponents'

afterEach(cleanup)

describe('portfolio components', () => {
  it('filters projects, resets the filter, and links cards to their details', () => {
    render(React.createElement(ProjectGrid, {
      projects: [
        { id: 1, title: 'Film one', category: 'Fiction', href: '/projects/film-one' },
        { id: 2, title: 'Film two', category: 'Documentary' },
        { id: 3, title: 'Film three', category: 'Fiction' },
      ],
    }))
    expect(screen.getByRole('link', { name: /film one/i }).getAttribute('href')).toBe('/projects/film-one')
    fireEvent.click(screen.getByRole('button', { name: 'Fiction' }))
    expect(screen.queryByText('Film two')).toBeNull()
    expect(screen.getByRole('button', { name: 'Fiction' }).getAttribute('aria-pressed')).toBe('true')
    fireEvent.click(screen.getByRole('button', { name: 'All projects' }))
    expect(screen.getByText('Film two')).toBeTruthy()
  })

  it('shows an empty state and leaves cards without a destination non-interactive', () => {
    const { unmount } = render(React.createElement(ProjectGrid, { projects: [] }))
    expect(screen.getByRole('status').textContent).toContain('No projects')
    unmount()
    render(React.createElement(ProjectCard, { title: 'Unlinked film', category: 'Fiction' }))
    expect(screen.queryByRole('link')).toBeNull()
  })

  it('accepts supported YouTube links and rejects other hosts', () => {
    const { rerender } = render(React.createElement(VideoEmbed, {
      url: 'https://youtu.be/abcdefghijk?t=10', title: 'Film trailer',
    }))
    expect(screen.getByTitle('Film trailer').getAttribute('src')).toBe('https://www.youtube-nocookie.com/embed/abcdefghijk')
    rerender(React.createElement(VideoEmbed, { url: 'https://youtube.com.evil.example/watch?v=abcdefghijk', title: 'Bad' }))
    expect(screen.queryByTitle('Bad')).toBeNull()
    expect(screen.getByText('Video unavailable.')).toBeTruthy()
  })

  it('provides a PDF fallback and rejects unsafe URLs', () => {
    const { rerender } = render(React.createElement(PDFViewer, { url: '/media/script.pdf', title: 'Screenplay' }))
    expect(screen.getByTitle('Screenplay').getAttribute('src')).toBe('/media/script.pdf')
    expect(screen.getByRole('link', { name: /open screenplay/i }).getAttribute('href')).toBe('/media/script.pdf')
    rerender(React.createElement(PDFViewer, { url: 'javascript:alert(1)', title: 'Screenplay' }))
    expect(screen.queryByRole('link')).toBeNull()
  })

  it('renders gallery captions and filters invalid social links', () => {
    render(React.createElement(ImageGallery, { images: [{ src: '/still.jpg', alt: 'On set', caption: 'Day one' }] }))
    expect(screen.getByRole('img', { name: 'On set' }).getAttribute('src')).toBe('/still.jpg')
    expect(screen.getByText('Day one')).toBeTruthy()
    render(React.createElement(SocialLinks, { links: [
      { platform: 'Instagram', url: 'https://instagram.com/example' },
      { platform: 'Invalid', url: 'javascript:alert(1)' },
    ] }))
    expect(screen.getByRole('link', { name: 'Instagram' }).getAttribute('rel')).toBe('noopener noreferrer')
    expect(screen.queryByText('Invalid')).toBeNull()
  })
})
