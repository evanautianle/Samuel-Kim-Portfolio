import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

const { settings, globals } = vi.hoisted(() => ({
  settings: {
    fullName: 'Filmmaker Name',
    professionalTitle: 'Director',
    email: 'film@example.com',
    socialLinks: [{ platform: 'instagram', url: 'https://instagram.com/example' }],
  },
  globals: {
    header: { navItems: [{ link: { type: 'custom', url: '/about', label: 'About' } }] },
    footer: { navItems: [{ link: { type: 'custom', url: '/privacy', label: 'Privacy' } }] },
  },
}))

vi.mock('@/utilities/getSiteSettings', () => ({ getSiteSettings: async () => settings }))
vi.mock('@/utilities/getGlobals', () => ({
  getCachedGlobal: (name: 'header' | 'footer') => async () => globals[name],
}))
vi.mock('next/navigation', () => ({ usePathname: () => '/' }))
vi.mock('@/providers/HeaderTheme', () => ({
  useHeaderTheme: () => ({ headerTheme: null, setHeaderTheme: () => {} }),
}))
vi.mock('@/providers/Theme/ThemeSelector', () => ({ ThemeSelector: () => null }))

import { Header } from '@/Header/Component'
import { Footer } from '@/Footer/Component'

afterEach(cleanup)

describe('portfolio navigation', () => {
  it('uses the CMS name, homepage section links and configured header links', async () => {
    render(await Header())
    expect(screen.getByRole('link', { name: 'Filmmaker Name' }).getAttribute('href')).toBe('/')
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Home' }).getAttribute('href')).toBe('/#home')
    expect(within(nav).getByRole('link', { name: 'Introduction' }).getAttribute('href')).toBe('/#introduction')
    expect(within(nav).getByRole('link', { name: 'Short Films' }).getAttribute('href')).toBe('/#short-films')
    expect(within(nav).getByRole('link', { name: 'Writing' }).getAttribute('href')).toBe('/#writing')
    expect(within(nav).getByRole('link', { name: 'Stills' }).getAttribute('href')).toBe('/#stills')
    expect(within(nav).getByRole('link', { name: 'Experience' }).getAttribute('href')).toBe('/#experience')
    expect(within(nav).getByRole('link', { name: 'Contact' }).getAttribute('href')).toBe('/#contact')
    expect(within(nav).getByRole('link', { name: 'About' }).getAttribute('href')).toBe('/about')
    expect(screen.queryByAltText('Payload Logo')).toBeNull()
  })

  it('shows CMS contact details, social links and configured footer links', async () => {
    render(await Footer())
    expect(screen.getByText('Director')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'film@example.com' }).getAttribute('href')).toBe('mailto:film@example.com')
    expect(screen.getByRole('link', { name: 'instagram' }).getAttribute('href')).toBe('https://instagram.com/example')
    expect(screen.getByRole('link', { name: 'Privacy' }).getAttribute('href')).toBe('/privacy')
    expect(screen.queryByAltText('Payload Logo')).toBeNull()
  })

  it('toggles the mobile menu and closes it on navigation or Escape', async () => {
    render(await Header())
    const button = screen.getByRole('button', { name: 'Open menu' })
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(button.getAttribute('aria-controls')).toBe(nav.id)
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(nav.className).toContain('hidden')
    expect(nav.className).toContain('lg:flex')
    expect(nav.className.split(' ')).toContain('absolute')
    expect(nav.className.split(' ')).toContain('lg:static')

    fireEvent.click(button)
    expect(button.getAttribute('aria-expanded')).toBe('true')
    expect(nav.className.split(' ')).not.toContain('hidden')
    fireEvent.click(within(nav).getByRole('link', { name: 'Writing' }))
    expect(button.getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(button)
    const contact = within(nav).getByRole('link', { name: 'Contact' })
    contact.focus()
    fireEvent.keyDown(contact, { key: 'Escape' })
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(button)

    fireEvent.click(button)
    fireEvent.click(within(nav).getByRole('link', { name: 'About' }))
    expect(button.getAttribute('aria-expanded')).toBe('false')
  })
})
