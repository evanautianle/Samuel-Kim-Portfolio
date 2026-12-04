import type { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Legacy Project', plural: 'Legacy Projects' },
  admin: {
    description: 'Projects created before Short Films, Writing, and Stills were separated. Existing content remains available here.',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'year', 'featured'],
  },
  access: {
    read: () => true,
    create: ({ req }) => req.user ? true : false,
    update: ({ req }) => req.user ? true : false,
    delete: ({ req }) => req.user ? true : false,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'category',
      type: 'text',
      required: true,
    },
    {
      name: 'portfolioSections',
      type: 'select',
      hasMany: true,
      label: 'Portfolio Sections',
      admin: {
        description: 'Choose where this project belongs on the homepage. A project can appear in more than one section.',
      },
      options: [
        { label: 'Short Films', value: 'short-films' },
        { label: 'Writing', value: 'writing' },
        { label: 'Stills', value: 'stills' },
      ],
    },
    {
      name: 'synopsis',
      type: 'textarea',
    },
    {
      name: 'description',
      type: 'richText',
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'youtubeUrl',
      type: 'text',
      label: 'YouTube URL',
    },
    {
      name: 'year',
      type: 'number',
    },
    {
      name: 'runtime',
      type: 'number',
      label: 'Runtime (minutes)',
    },
    {
      name: 'roles',
      type: 'array',
      fields: [
        {
          name: 'role',
          type: 'text',
        },
      ],
    },
    {
      name: 'credits',
      type: 'textarea',
    },
    {
      name: 'screenplayPdf',
      type: 'upload',
      relationTo: 'media',
      label: 'Screenplay PDF',
    },
    {
      name: 'gallery',
      type: 'array',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'caption',
          type: 'text',
        },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: false,
      label: 'Publication Status',
    },
  ],
  timestamps: true,
}
