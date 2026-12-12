import type { CollectionConfig } from 'payload'

export const Timeline: CollectionConfig = {
  slug: 'timeline',
  labels: { singular: 'Experience', plural: 'Experience' },
  admin: {
    description: 'Add work, education, and other experience to your timeline.',
    useAsTitle: 'title',
    defaultColumns: ['title', 'organisation', 'type', 'startDate', 'currentPosition'],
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
      name: 'organisation',
      type: 'text',
      required: true,
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Education', value: 'education' },
        { label: 'Experience', value: 'experience' },
        { label: 'Award', value: 'award' },
      ],
      required: true,
    },
    {
      name: 'startDate',
      type: 'date',
      required: true,
      label: 'Start Date',
    },
    {
      name: 'endDate',
      type: 'date',
      label: 'End Date',
    },
    {
      name: 'currentPosition',
      type: 'checkbox',
      defaultValue: false,
      label: 'Currently in this position',
    },
    {
      name: 'description',
      type: 'richText',
      admin: { hidden: true },
    },
    {
      name: 'skills',
      type: 'array',
      admin: { hidden: true },
      fields: [
        {
          name: 'skill',
          type: 'text',
        },
      ],
    },
  ],
  timestamps: true,
}
