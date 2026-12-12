import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import configPromise from '@/payload.config'
import BeforeDashboard from '@/components/BeforeDashboard'
import { Awards } from '@/collections/Awards'
import { ShortFilms, Writing, Stills } from '@/collections/PortfolioWork'
import { Timeline } from '@/collections/Timeline'

afterEach(cleanup)

describe('portfolio admin experience', () => {
  it('groups portfolio and template tools without removing their collections', async () => {
    const config = await configPromise
    const groups = Object.fromEntries(config.collections.map(({ slug, admin }) => [slug, admin.group]))
    for (const slug of ['awards', 'projects', 'posts', 'categories']) {
      expect(groups[slug]).toBe(false)
      expect(config.collections.find((collection) => collection.slug === slug)?.admin.hidden).not.toBe(true)
    }
    expect(groups['short-films']).toBe('Portfolio')
    expect(groups.writing).toBe('Portfolio')
    expect(groups.stills).toBe('Portfolio')
    expect(groups['site-settings']).toBe('Portfolio')
    expect(groups['contact-submissions']).toBe('Portfolio')
    expect(groups.pages).toBe('Website')
    expect(groups.users).toBe('Advanced')
    expect(groups.redirects).toBe('Advanced')
    expect(groups.forms).toBe('Advanced')
    expect(groups['form-submissions']).toBe('Advanced')
    expect(groups.search).toBe(false)
    expect(config.collections.find(({ slug }) => slug === 'search')?.admin.hidden).not.toBe(true)
    expect(config.globals.find(({ slug }) => slug === 'header')?.admin.group).toBe('Website')
    expect(config.globals.find(({ slug }) => slug === 'footer')?.admin.group).toBe('Website')
  })

  it('provides editing guidance instead of template setup instructions', () => {
    render(React.createElement(BeforeDashboard))
    expect(screen.getByRole('link', { name: 'Home & Introduction' }).getAttribute('href')).toBe('/admin/collections/site-settings')
    expect(screen.getByRole('link', { name: 'Short Films' }).getAttribute('href')).toBe('/admin/collections/short-films')
    expect(screen.queryByText(/seed/i)).toBeNull()
  })

  it('hides writing covers without removing the stored field or generating new covers', () => {
    expect(Writing.fields).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: 'thumbnail', admin: expect.objectContaining({ hidden: true }) }),
    ]))
    expect(Writing.hooks?.beforeChange).toBeUndefined()
    for (const collection of [ShortFilms, Stills]) {
      expect(collection.fields).toEqual(expect.arrayContaining([
        expect.objectContaining({ name: 'thumbnail', admin: expect.not.objectContaining({ hidden: true }) }),
      ]))
    }
  })

  it('keeps award relationships to legacy projects and supports the new work collections', () => {
    expect(Awards.fields).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: 'projectRelationship', relationTo: 'projects' }),
      expect.objectContaining({ name: 'portfolioWork', relationTo: ['short-films', 'writing', 'stills'] }),
    ]))
  })

  it('requires an image and automatically displays new stills', () => {
    expect(Stills.fields).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: 'thumbnail', required: true }),
      expect.objectContaining({ name: 'synopsis', label: 'Description' }),
      expect.objectContaining({ name: 'featured', defaultValue: true, admin: expect.objectContaining({ hidden: true }) }),
      expect.objectContaining({ name: 'published', defaultValue: true, admin: expect.objectContaining({ hidden: true }) }),
      expect.objectContaining({ name: 'title', admin: expect.objectContaining({ hidden: true }) }),
      expect.objectContaining({ name: 'gallery', admin: expect.objectContaining({ hidden: true }) }),
    ]))
  })

  it('hides experience descriptions and skills in the editor', () => {
    expect(Timeline.fields).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: 'description', admin: expect.objectContaining({ hidden: true }) }),
      expect.objectContaining({ name: 'skills', admin: expect.objectContaining({ hidden: true }) }),
    ]))
  })

  it('restricts public reads of each new collection to published work', () => {
    for (const collection of [ShortFilms, Writing, Stills]) {
      const read = collection.access?.read
      expect(read).toBeDefined()
      if (!read) throw new Error('Missing read access')
      expect(read({ req: { user: null } } as Parameters<typeof read>[0])).toEqual({
        published: { equals: true },
      })
    }
  })
})
