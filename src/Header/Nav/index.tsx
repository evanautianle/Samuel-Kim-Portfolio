'use client'

import React, { useId, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import Link from 'next/link'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []
  const [open, setOpen] = useState(false)
  const navId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls={navId}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && open) setOpen(false)
        }}
        className="rounded p-2 text-[#F5F3EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B78A63] lg:hidden"
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav
        id={navId}
        aria-label="Main navigation"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a')) setOpen(false)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && open) {
            setOpen(false)
            buttonRef.current?.focus()
          }
        }}
        className={`${open ? 'flex' : 'hidden'} absolute left-0 top-full z-50 max-h-[calc(100vh-5rem)] w-full flex-col gap-4 overflow-y-auto bg-[#101010] px-5 pb-5 pt-2 font-label text-sm text-[#F5F3EF] sm:px-8 lg:static lg:flex lg:max-h-none lg:w-auto lg:flex-row lg:items-center lg:gap-x-5 lg:overflow-visible lg:whitespace-nowrap lg:bg-transparent lg:p-0`}
      >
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
    </>
  )
}
