'use client'

import React from 'react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import Link from 'next/link'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []

  return (
    <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-3 font-label text-sm text-[#F5F3EF]">
      <Link href="/#work" className="hover:text-[#D0A47E]">Work</Link>
      <Link href="/#experience" className="hover:text-[#D0A47E]">Experience</Link>
      <Link href="/#contact" className="hover:text-[#D0A47E]">Contact</Link>
      {navItems.map(({ link }, i) => {
        return <CMSLink key={i} {...link} className="hover:text-[#D0A47E]" />
      })}
    </nav>
  )
}
