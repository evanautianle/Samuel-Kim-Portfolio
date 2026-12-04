import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

export const getSiteSettings = cache(async () => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'site-settings',
    limit: 1,
    sort: '-updatedAt',
    depth: 1,
    overrideAccess: false,
  })

  return result.docs[0] ?? null
})
