import React from 'react'
import Link from 'next/link'

interface ContactCTAProps {
  href: string
  title?: string
  description?: string
  linkText?: string
}

export function ContactCTA({
  href,
  title = 'Let’s create something together',
  description = 'Have a project in mind? Get in touch.',
  linkText = 'Get in touch',
}: ContactCTAProps) {
  return (
    <section className="rounded-lg bg-[#1B1B1B] p-6 text-[#F5F3EF] md:p-10">
      <h2 className="font-heading text-3xl">{title}</h2>
      <p className="mt-3 font-body text-[#A5A5A5]">{description}</p>
      <Link href={href} className="mt-6 inline-block rounded bg-[#B78A63] px-5 py-3 font-label font-medium text-[#101010] hover:bg-[#d0a47e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B78A63]">
        {linkText}
      </Link>
    </section>
  )
}
