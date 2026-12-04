import type { CollectionConfig } from 'payload'

export const Awards: CollectionConfig = {
  slug: 'awards',
  admin: {
    useAsTitle: 'awardName',
    defaultColumns: ['awardName', 'festival', 'year', 'awardType'],
  },
  access: {
    read: () => true,
    create: ({ req }) => req.user ? true : false,
    update: ({ req }) => req.user ? true : false,
    delete: ({ req }) => req.user ? true : false,
  },
  fields: [
    {
      name: 'awardName',
      type: 'text',
      required: true,
      label: 'Award Name',
    },
    {
      name: 'festival',
      type: 'text',
      required: true,
      label: 'Festival / Organisation',
    },
    {
      name: 'year',
      type: 'number',
      required: true,
    },
    {
      name: 'projectRelationship',
      type: 'relationship',
      relationTo: 'projects',
      label: 'Legacy Project',
      admin: { condition: (_, siblingData) => Boolean(siblingData?.projectRelationship) },
    },
    {
      name: 'portfolioWork',
      type: 'relationship',
      relationTo: ['short-films', 'writing', 'stills'],
      label: 'Related Work',
    },
    {
      name: 'awardType',
      type: 'select',
      label: 'Award Type',
      options: [
        { label: 'Selection', value: 'selection' },
        { label: 'Nomination', value: 'nomination' },
        { label: 'Winner', value: 'winner' },
        { label: 'Achievement', value: 'achievement' },
      ],
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
    },
  ],
  timestamps: true,
}
