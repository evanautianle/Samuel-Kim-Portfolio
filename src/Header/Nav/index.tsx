'use client'

import React from 'react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import Link from 'next/link'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []

  return (
    <nav aria-label="Main navigation" className="flex w-full items-center gap-x-5 overflow-x-auto whitespace-nowrap pb-1 font-label text-sm text-[#F5F3EF] lg:w-auto">
      <Link href="/#home" className="hover:text-[#D0A47E]">Home</Link>
      <Link href="/#introduction" className="hover:text-[#D0A47E]">Introduction</Link>
      <Link href="/#short-films" className="hover:text-[#D0A47E]">Short Films</Link>
      <Link href="/#writing" className="hover:text-[#D0A47E]">Writing</Link>
      <Link href="/#stills" className="hover:text-[#D0A47E]">Stills</Link>
      <Link href="/#experience" className="hover:text-[#D0A47E]">Experience</Link>
      <Link href="/#contact" className="hover:text-[#D0A47E]">Contact</Link>
      {navItems.map(({ link }, i) => {
        return <CMSLink key={i} {...link} className="hover:text-[#D0A47E]" />
      })}
    </nav>
  )
}
