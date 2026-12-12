import type { CollectionConfig, Field } from 'payload'
import { authenticated } from '@/access/authenticated'

const filmFields: Field[] = [
  { name: 'youtubeUrl', type: 'text', label: 'YouTube URL' },
]

const gallery: Field = {
  name: 'gallery',
  type: 'array',
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', type: 'text' },
  ],
}

function portfolioCollection(
  slug: string,
  singular: string,
  plural: string,
  description: string,
  extraFields: Field[],
  options?: { hideThumbnail?: boolean },
): CollectionConfig {
  return {
    slug,
    labels: { singular, plural },
    admin: {
      useAsTitle: 'title',
      defaultColumns: ['title', 'year', 'featured', 'published'],
      description,
    },
    access: {
      read: ({ req }) => req.user ? true : { published: { equals: true } },
      create: authenticated,
      update: authenticated,
      delete: authenticated,
    },
    fields: [
      { name: 'title', type: 'text', required: true },
      { name: 'category', type: 'text', label: 'Type or genre' },
      { name: 'synopsis', type: 'textarea', label: 'Short introduction' },
      {
        name: 'thumbnail',
        type: 'upload',
        relationTo: 'media',
        label: 'Cover image',
        admin: options?.hideThumbnail ? { hidden: true } : undefined,
      },
      { name: 'year', type: 'number', label: 'Year released' },
      ...extraFields,
      {
        name: 'featured',
        type: 'checkbox',
        defaultValue: false,
        label: 'Show on homepage',
        admin: { description: 'Select this and Published to display the item on the homepage.' },
      },
      { name: 'published', type: 'checkbox', defaultValue: false, label: 'Published' },
    ],
    timestamps: true,
  }
}

export const ShortFilms = portfolioCollection(
  'short-films',
  'Short Film',
  'Short Films',
  'Add films with YouTube links.',
  filmFields,
)

export const Writing = portfolioCollection(
  'writing',
  'Writing',
  'Writing',
  'Add screenplays, scripts, and other writing.',
  [{ name: 'screenplayPdf', type: 'upload', relationTo: 'media', label: 'Writing or screenplay PDF' }],
  { hideThumbnail: true },
)

export const Stills = portfolioCollection(
  'stills',
  'Still',
  'Stills',
  'Add photography, design, and other visual work.',
  [gallery],
)
