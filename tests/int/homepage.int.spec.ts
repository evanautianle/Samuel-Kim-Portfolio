import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

const { find } = vi.hoisted(() => ({ find: vi.fn() }))
vi.mock('@payload-config', () => ({ default: Promise.resolve({}) }))
vi.mock('payload', () => ({ getPayload: vi.fn(async () => ({ find })) }))
vi.mock('@/components/Media', () => ({
  Media: ({ resource }: { resource: { url: string } }) =>
    React.createElement('img', { alt: '', src: resource.url }),
}))
vi.mock('@/components/RichText', () => ({
  default: ({ data }: { data: { root: { children: { text: string }[] } } }) =>
    React.createElement('div', null, data.root.children.map((node) => node.text).join('')),
}))

import HomePage from '@/app/(frontend)/page'
import { getHomepageData } from '@/utilities/getHomepageData'

afterEach(() => {
  cleanup()
  find.mockReset()
})

describe('homepage content', () => {
  it('queries public featured work from every collection and the latest experience', async () => {
    find.mockResolvedValue({ docs: [] })
    expect(await getHomepageData()).toEqual({
      settings: null, projects: [], shortFilms: [], writing: [], stills: [], entries: [],
    })
    expect(find).toHaveBeenCalledWith(expect.objectContaining({
      collection: 'site-settings', limit: 1, sort: '-updatedAt', overrideAccess: false,
    }))
    expect(find).toHaveBeenCalledWith(expect.objectContaining({
      collection: 'projects',
      where: { and: [{ featured: { equals: true } }, { published: { equals: true } }] },
      overrideAccess: false,
    }))
    for (const collection of ['short-films', 'writing']) {
      expect(find).toHaveBeenCalledWith(expect.objectContaining({
        collection,
        where: { and: [{ featured: { equals: true } }, { published: { equals: true } }] },
        sort: '-year',
        limit: 6,
        overrideAccess: false,
      }))
    }
    expect(find).toHaveBeenCalledWith(expect.objectContaining({
      collection: 'stills',
      where: { and: [{ featured: { equals: true } }, { published: { equals: true } }] },
      sort: '-year',
      limit: 0,
      pagination: false,
      overrideAccess: false,
    }))
    expect(find).toHaveBeenCalledWith(expect.objectContaining({
      collection: 'timeline', limit: 3, sort: '-startDate', overrideAccess: false,
    }))
  })

  it('renders CMS content and reflects edits on the next request', async () => {
    const settings = {
      fullName: 'Filmmaker Name',
      professionalTitle: 'Director',
      heroImage: { url: '/media/hero.jpg' },
      homepageIntroduction: { root: { children: [{ text: 'First introduction' }] } },
      creativeInterests: [{ interest: 'Documentary' }],
      email: 'film@example.com',
    }
    find.mockImplementation(async ({ collection }) => ({
      docs: collection === 'site-settings' ? [settings] : collection === 'projects'
        ? [
            { id: '1', title: 'Featured film', category: 'Fiction', year: 2025, portfolioSections: ['short-films', 'writing'] },
            { id: '2', title: 'Photographs', synopsis: 'Legacy image', thumbnail: { url: '/legacy.jpg' }, category: 'Photography', portfolioSections: ['stills'] },
            { id: '3', title: 'Older work', category: 'Other' },
          ]
        : collection === 'short-films'
          ? [{ id: '4', title: 'New film', year: 2026 }]
          : collection === 'writing'
            ? [{ id: '5', title: 'New screenplay', year: 2024 }]
            : collection === 'stills'
              ? [{ id: '6', synopsis: 'New image', thumbnail: { url: '/new.jpg' }, year: 2026 }]
              : [{ id: '1', title: 'Editor', organisation: 'Studio', startDate: '2025-01-01', description: { root: { children: [{ text: 'Old experience description' }] } } }],
    }))
    const first = render(await HomePage())
    for (const id of ['home', 'introduction', 'short-films', 'writing', 'stills', 'experience', 'contact']) {
      expect(first.container.querySelector(`section#${id}`)).toBeTruthy()
    }
    expect(screen.getByRole('heading', { name: 'Filmmaker Name' })).toBeTruthy()
    expect(screen.getByText('First introduction')).toBeTruthy()
    expect(screen.getByText('Documentary')).toBeTruthy()
    expect(within(screen.getByRole('region', { name: 'Short Films' })).getByText('Featured film')).toBeTruthy()
    expect(within(screen.getByRole('region', { name: 'Short Films' })).getByText('New film')).toBeTruthy()
    expect(within(screen.getByRole('region', { name: 'Writing' })).getByText('Featured film')).toBeTruthy()
    expect(within(screen.getByRole('region', { name: 'Writing' })).getByText('New screenplay')).toBeTruthy()
    expect(within(screen.getByRole('region', { name: 'Stills' })).getByText('Legacy image')).toBeTruthy()
    expect(within(screen.getByRole('region', { name: 'Stills' })).getByText('New image')).toBeTruthy()
    expect(within(screen.getByRole('region', { name: 'More Work' })).getByText('Older work')).toBeTruthy()
    expect(screen.getByText('Editor')).toBeTruthy()
    expect(screen.queryByText('Old experience description')).toBeNull()
    expect(screen.getByRole('link', { name: 'Send an email' }).getAttribute('href')).toBe('mailto:film@example.com')
    expect(first.container.querySelector('img[src="/media/hero.jpg"]')).toBeTruthy()

    first.unmount()
    settings.homepageIntroduction.root.children[0].text = 'Updated introduction'
    settings.heroImage.url = '/media/new-hero.jpg'
    render(await HomePage())
    expect(screen.getByText('Updated introduction')).toBeTruthy()
    expect(document.querySelector('img[src="/media/new-hero.jpg"]')).toBeTruthy()
  })

  it('orders new and legacy work together and limits each section to six', async () => {
    find.mockImplementation(async ({ collection }) => ({
      docs: collection === 'short-films'
        ? Array.from({ length: 6 }, (_, index) => ({
            id: `new-${index}`, title: `Film ${index}`, year: 2020 + index,
          }))
        : collection === 'projects'
          ? [
              { id: 'legacy-new', title: 'Recent legacy film', year: 2026, portfolioSections: ['short-films'] },
              { id: 'legacy-old', title: 'Old legacy film', year: 2019, portfolioSections: ['short-films'] },
            ]
          : [],
    }))
    render(await HomePage())
    const filmCards = within(screen.getByRole('region', { name: 'Short Films' })).getAllByRole('listitem')
    expect(filmCards).toHaveLength(6)
    expect(filmCards[0].textContent).toContain('Recent legacy film')
    expect(filmCards[1].textContent).toContain('Film 5')
    expect(screen.queryByText('Film 0')).toBeNull()
    expect(screen.queryByText('Old legacy film')).toBeNull()
  })

  it('shows compact writing cards with PDF links instead of cover images', async () => {
    find.mockImplementation(async ({ collection }) => ({
      docs: collection === 'writing'
        ? [
            { id: '1', title: 'Screenplay', category: 'Script', year: 2024, synopsis: 'A story', thumbnail: { url: '/cover.jpg' }, screenplayPdf: { url: '/media/script.pdf' } },
            { id: '2', title: 'No document', thumbnail: { url: '/unused.jpg' } },
          ]
        : collection === 'projects'
          ? [{ id: '3', title: 'Legacy script', portfolioSections: ['writing'], screenplayPdf: { url: '/media/legacy.pdf' } }]
          : [],
    }))
    render(await HomePage())
    const writing = within(screen.getByRole('region', { name: 'Writing' }))
    expect(writing.getByRole('link', { name: /screenplay/i }).getAttribute('href')).toBe('/media/script.pdf')
    expect(writing.getByRole('link', { name: /legacy script/i }).getAttribute('href')).toBe('/media/legacy.pdf')
    expect(writing.getByText('2024')).toBeTruthy()
    expect(writing.getByText('A story')).toBeTruthy()
    expect(writing.queryByRole('link', { name: /no document/i })).toBeNull()
    expect(writing.queryAllByRole('img')).toHaveLength(0)
    expect(writing.getAllByRole('listitem')[0].querySelector('svg')).toBeTruthy()
  })

  it('shows each still as one image with its description and year in an enlarged dialog', async () => {
    const showModal = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal')
    const close = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'close')
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
      configurable: true, value() { this.setAttribute('open', '') },
    })
    Object.defineProperty(HTMLDialogElement.prototype, 'close', {
      configurable: true, value() { this.removeAttribute('open'); this.dispatchEvent(new Event('close')) },
    })
    try {
      find.mockImplementation(async ({ collection }) => ({
        docs: collection === 'stills' ? [{
          id: '1', year: 2025, synopsis: 'Behind the scenes',
          thumbnail: {
            url: '/cover.jpg',
            sizes: {
              thumbnail: { url: '/cover-300.jpg', width: 300 },
              small: { url: '/cover-600.jpg', width: 600 },
              medium: { url: '/cover-900.jpg', width: 900 },
            },
          },
          gallery: [
            { image: { url: '/cover.jpg' } },
            { image: { url: '/still.jpg' }, caption: 'A quiet moment' },
          ],
        }] : [],
      }))
      render(await HomePage())
      const gallery = within(screen.getByRole('region', { name: 'Stills' }))
      const cards = gallery.getAllByRole('button', { name: 'View image: Behind the scenes' })
      expect(cards).toHaveLength(1)
      const thumbnail = cards[0].querySelector('img')
      expect(thumbnail?.getAttribute('src')).toBe('/cover-600.jpg')
      expect(thumbnail?.getAttribute('srcset')).toBe('/cover-300.jpg 300w, /cover-600.jpg 600w, /cover-900.jpg 900w')
      expect(within(cards[0]).getByText('Behind the scenes')).toBeTruthy()
      expect(within(cards[0]).getByText('2025')).toBeTruthy()
      fireEvent.click(cards[0])
      const dialog = screen.getByRole('dialog', { name: 'Image details' })
      expect(within(dialog).getByRole('img').getAttribute('src')).toBe('/cover.jpg')
      expect(within(dialog).getByRole('img').getAttribute('srcset')).toBe('/cover-300.jpg 300w, /cover-600.jpg 600w, /cover-900.jpg 900w')
      expect(within(dialog).getByText('Behind the scenes')).toBeTruthy()
      expect(within(dialog).getByText('2025')).toBeTruthy()
      fireEvent.click(within(dialog).getByRole('button', { name: 'Close image' }))
      expect(screen.queryByRole('dialog')).toBeNull()
    } finally {
      if (showModal) Object.defineProperty(HTMLDialogElement.prototype, 'showModal', showModal)
      else Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
      if (close) Object.defineProperty(HTMLDialogElement.prototype, 'close', close)
      else Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
    }
  })

  it('shows more than six stills in the gallery', async () => {
    find.mockImplementation(async ({ collection }) => ({
      docs: collection === 'stills'
        ? Array.from({ length: 8 }, (_, index) => ({
            id: `still-${index}`, synopsis: `Image ${index}`, thumbnail: { url: `/image-${index}.jpg` },
          }))
        : [],
    }))
    render(await HomePage())
    const cards = within(screen.getByRole('region', { name: 'Stills' })).getAllByRole('listitem')
    expect(cards).toHaveLength(8)
    expect(cards[0].querySelector('img')?.getAttribute('src')).toBe('/image-0.jpg')
  })
})
