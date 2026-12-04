import type { CollectionConfig, Field } from 'payload'
import { authenticated } from '@/access/authenticated'

const filmFields: Field[] = [
  { name: 'youtubeUrl', type: 'text', label: 'YouTube URL' },
  { name: 'runtime', type: 'number', label: 'Runtime (minutes)', min: 0 },
  {
    name: 'roles',
    type: 'array',
    fields: [{ name: 'role', type: 'text', required: true }],
  },
  { name: 'credits', type: 'textarea' },
  { name: 'screenplayPdf', type: 'upload', relationTo: 'media', label: 'Screenplay PDF' },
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
      { name: 'description', type: 'richText' },
      { name: 'thumbnail', type: 'upload', relationTo: 'media', label: 'Cover image' },
      { name: 'year', type: 'number' },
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
  'Add films, trailers, credits, and production photographs.',
  [...filmFields, gallery],
)

export const Writing = portfolioCollection(
  'writing',
  'Writing',
  'Writing',
  'Add screenplays, scripts, and other writing.',
  [{ name: 'screenplayPdf', type: 'upload', relationTo: 'media', label: 'Writing or screenplay PDF' }],
)

export const Stills = portfolioCollection(
  'stills',
  'Still',
  'Stills',
  'Add photography, design, and other visual work.',
  [gallery],
)
