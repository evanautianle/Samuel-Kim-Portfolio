import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import configPromise from '@/payload.config'
import BeforeDashboard from '@/components/BeforeDashboard'

afterEach(cleanup)

describe('portfolio admin experience', () => {
  it('groups portfolio and template tools without removing their collections', async () => {
    const config = await configPromise
    const groups = Object.fromEntries(config.collections.map(({ slug, admin }) => [slug, admin.group]))
    expect(groups.projects).toBe('Portfolio')
    expect(groups['site-settings']).toBe('Portfolio')
    expect(groups['contact-submissions']).toBe('Portfolio')
    expect(groups.pages).toBe('Website')
    expect(groups.posts).toBe('Website')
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
    expect(screen.getByRole('link', { name: 'Site Settings' }).getAttribute('href')).toBe('/admin/collections/site-settings')
    expect(screen.getByRole('link', { name: 'Projects' }).getAttribute('href')).toBe('/admin/collections/projects')
    expect(screen.queryByText(/seed/i)).toBeNull()
  })
})
