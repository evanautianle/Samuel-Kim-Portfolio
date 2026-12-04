import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { getSiteSettings } from './getSiteSettings'

export async function getHomepageData() {
  const payload = await getPayload({ config: configPromise })
  const [settings, projects, timeline] = await Promise.all([
    getSiteSettings(),
    payload.find({
      collection: 'projects',
      where: {
        and: [
          { featured: { equals: true } },
          { published: { equals: true } },
        ],
      },
      sort: '-year',
      limit: 0,
      pagination: false,
      depth: 1,
      overrideAccess: false,
    }),
    payload.find({
      collection: 'timeline',
      sort: '-startDate',
      limit: 3,
      overrideAccess: false,
    }),
  ])

  return {
    settings,
    projects: projects.docs,
    entries: timeline.docs,
  }
}
