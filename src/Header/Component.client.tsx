'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

import type { Header } from '@/payload-types'

import { HeaderNav } from './Nav'

interface HeaderClientProps {
  data: Header | null
  name?: string | null
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data, name }) => {
  const headerRef = useRef<HTMLElement>(null)
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  if (!data) {
    return <header className="text-black dark:text-white" ref={headerRef} />
  }

  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    const updateHeight = () => {
      document.documentElement.style.setProperty('--site-header-height', `${header.offsetHeight}px`)
    }

    updateHeight()
    window.addEventListener('resize', updateHeight)
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateHeight)
    observer?.observe(header)

    return () => {
      window.removeEventListener('resize', updateHeight)
      observer?.disconnect()
      document.documentElement.style.removeProperty('--site-header-height')
    }
  }, [])

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-[#101010] text-[#F5F3EF]" {...(theme ? { 'data-theme': theme } : {})}>
      <div className="mx-auto flex w-full max-w-[80rem] flex-wrap items-center justify-between gap-x-8 px-5 py-4 sm:px-8 lg:flex-nowrap lg:px-12">
        <Link href="/" className="font-heading text-xl font-semibold tracking-wide text-[#F5F3EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B78A63]">
          {name || 'Portfolio'}
        </Link>
        <HeaderNav data={data} />
      </div>
    </header>
  )
}
