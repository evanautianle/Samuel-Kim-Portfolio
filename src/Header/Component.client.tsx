'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { HeaderNav } from './Nav'

interface HeaderClientProps {
  data: Header
  name?: string | null
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data, name }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  return (
    <header className="relative z-20 bg-[#101010] text-[#F5F3EF]" {...(theme ? { 'data-theme': theme } : {})}>
      <div className="mx-auto flex w-full max-w-[80rem] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-6 sm:px-8 lg:px-12">
        <Link href="/" className="font-heading text-xl font-semibold tracking-wide text-[#F5F3EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B78A63]">
          {name || 'Portfolio'}
        </Link>
        <HeaderNav data={data} />
      </div>
    </header>
  )
}
