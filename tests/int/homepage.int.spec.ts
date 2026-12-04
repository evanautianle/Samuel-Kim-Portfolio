import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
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
  it('queries public featured projects and the latest timeline entries', async () => {
    find.mockResolvedValue({ docs: [] })
    expect(await getHomepageData()).toEqual({ settings: null, projects: [], entries: [] })
    expect(find).toHaveBeenCalledWith(expect.objectContaining({
      collection: 'site-settings', limit: 1, sort: '-updatedAt', overrideAccess: false,
    }))
    expect(find).toHaveBeenCalledWith(expect.objectContaining({
      collection: 'projects',
      where: { and: [{ featured: { equals: true } }, { published: { equals: true } }] },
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
            { id: '2', title: 'Photographs', category: 'Photography', portfolioSections: ['stills'] },
            { id: '3', title: 'Older work', category: 'Other' },
          ]
        : [{ id: '1', title: 'Editor', organisation: 'Studio', startDate: '2025-01-01' }],
    }))
    const first = render(await HomePage())
    for (const id of ['home', 'introduction', 'short-films', 'writing', 'stills', 'experience', 'contact']) {
      expect(first.container.querySelector(`section#${id}`)).toBeTruthy()
    }
    expect(screen.getByRole('heading', { name: 'Filmmaker Name' })).toBeTruthy()
    expect(screen.getByText('First introduction')).toBeTruthy()
    expect(screen.getByText('Documentary')).toBeTruthy()
    expect(within(screen.getByRole('region', { name: 'Short Films' })).getByText('Featured film')).toBeTruthy()
    expect(within(screen.getByRole('region', { name: 'Writing' })).getByText('Featured film')).toBeTruthy()
    expect(within(screen.getByRole('region', { name: 'Stills' })).getByText('Photographs')).toBeTruthy()
    expect(within(screen.getByRole('region', { name: 'More Work' })).getByText('Older work')).toBeTruthy()
    expect(screen.getByText('Editor')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Send an email' }).getAttribute('href')).toBe('mailto:film@example.com')
    expect(first.container.querySelector('img[src="/media/hero.jpg"]')).toBeTruthy()

    first.unmount()
    settings.homepageIntroduction.root.children[0].text = 'Updated introduction'
    settings.heroImage.url = '/media/new-hero.jpg'
    render(await HomePage())
    expect(screen.getByText('Updated introduction')).toBeTruthy()
    expect(document.querySelector('img[src="/media/new-hero.jpg"]')).toBeTruthy()
  })
})
