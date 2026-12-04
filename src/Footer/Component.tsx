import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { SocialLinks } from '@/components/DesignSystem/SocialLinks'
import { getSiteSettings } from '@/utilities/getSiteSettings'

export async function Footer() {
  const [footerData, settings] = await Promise.all([
    getCachedGlobal('footer', 1)(),
    getSiteSettings(),
  ])

  const navItems = footerData?.navItems || []
  const socialLinks = (settings?.socialLinks || []).flatMap(({ platform, url }) =>
    platform && url ? [{ platform, url }] : [],
  )

  return (
    <footer data-theme="dark" className="mt-auto border-t border-[#303030] bg-[#101010] text-[#F5F3EF]">
      <div className="mx-auto flex w-full max-w-[80rem] flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:justify-between lg:px-12">
        <div className="space-y-3">
          <Link className="font-heading text-xl font-semibold tracking-wide" href="/">
            {settings?.fullName || 'Portfolio'}
          </Link>
          {settings?.professionalTitle && (
            <p className="font-label text-sm text-[#A5A5A5]">{settings.professionalTitle}</p>
          )}
          {settings?.email && (
            <a className="block font-label text-sm text-[#F5F3EF] underline underline-offset-4" href={`mailto:${settings.email}`}>
              {settings.email}
            </a>
          )}
          <SocialLinks links={socialLinks} />
        </div>

        <div className="flex flex-col-reverse items-start md:flex-row gap-4 md:items-center">
          <ThemeSelector />
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-4 font-label text-sm">
            {navItems.map(({ link }, i) => {
              return <CMSLink className="text-[#F5F3EF] hover:text-[#D0A47E]" key={i} {...link} />
            })}
          </nav>
        </div>
      </div>
    </footer>
  )
}
