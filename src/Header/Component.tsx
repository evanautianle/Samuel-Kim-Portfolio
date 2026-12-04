import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getSiteSettings } from '@/utilities/getSiteSettings'
import React from 'react'

export async function Header() {
  const [headerData, settings] = await Promise.all([
    getCachedGlobal('header', 1)(),
    getSiteSettings(),
  ])

  return <HeaderClient data={headerData} name={settings?.fullName} />
}
