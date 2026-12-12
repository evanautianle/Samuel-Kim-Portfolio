import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { getSiteSettings } from './getSiteSettings'

export async function getHomepageData() {
  try {
    const payload = await getPayload({ config: configPromise })
    const [settings, projects, shortFilms, writing, stills, timeline] = await Promise.all([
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
        collection: 'short-films',
        where: { and: [{ featured: { equals: true } }, { published: { equals: true } }] },
        sort: '-year',
        limit: 6,
        depth: 1,
        overrideAccess: false,
      }),
      payload.find({
        collection: 'writing',
        where: { and: [{ featured: { equals: true } }, { published: { equals: true } }] },
        sort: '-year',
        limit: 6,
        depth: 1,
        overrideAccess: false,
      }),
      payload.find({
        collection: 'stills',
        where: { and: [{ featured: { equals: true } }, { published: { equals: true } }] },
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
      shortFilms: shortFilms.docs,
      writing: writing.docs,
      stills: stills.docs,
      entries: timeline.docs,
    }
  } catch (error) {
    console.warn('Could not fetch homepage data:', error)
    return {
      settings: null,
      projects: [],
      shortFilms: [],
      writing: [],
      stills: [],
      entries: [],
    }
  }
}
