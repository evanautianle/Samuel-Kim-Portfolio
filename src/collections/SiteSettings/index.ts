import type { CollectionConfig } from 'payload'

export const SiteSettings: CollectionConfig = {
  slug: 'site-settings',
  labels: { singular: 'Home & Introduction', plural: 'Home & Introduction' },
  admin: {
    description: 'Edit the homepage, biography, images, contact information, and social links. The most recently updated entry is used.',
    useAsTitle: 'fullName',
  },
  access: {
    read: () => true,
    create: ({ req }) => req.user ? true : false,
    update: ({ req }) => req.user ? true : false,
    delete: ({ req }) => req.user ? true : false,
  },
  fields: [
    {
      name: 'fullName',
      type: 'text',
      required: true,
      label: 'Full Name',
    },
    {
      name: 'professionalTitle',
      type: 'text',
      required: true,
      label: 'Professional Title',
    },
    {
      name: 'biography',
      type: 'richText',
    },
    {
      name: 'profileImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Profile Image',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Hero Image',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      label: 'Contact Email',
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          options: [
            { label: 'Twitter', value: 'twitter' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'GitHub', value: 'github' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'Facebook', value: 'facebook' },
            { label: 'Website', value: 'website' },
            { label: 'Other', value: 'other' },
          ],
        },
        {
          name: 'url',
          type: 'text',
        },
      ],
    },
    {
      name: 'cvPdf',
      type: 'upload',
      relationTo: 'media',
      label: 'CV PDF',
    },
    {
      name: 'homepageIntroduction',
      type: 'richText',
      label: 'Introduction',
    },
    {
      name: 'creativeInterests',
      type: 'array',
      label: 'Creative Interests',
      fields: [
        {
          name: 'interest',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
  timestamps: true,
}
