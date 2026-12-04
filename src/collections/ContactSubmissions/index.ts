import type { CollectionConfig } from 'payload'

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  labels: { singular: 'Contact Message', plural: 'Contact Messages' },
  admin: {
    useAsTitle: 'senderName',
    defaultColumns: ['senderName', 'email', 'subject', 'submissionDate', 'status'],
  },
  access: {
    read: ({ req }) => req.user ? true : false,
    create: () => true,
    update: ({ req }) => req.user ? true : false,
    delete: ({ req }) => req.user ? true : false,
  },
  fields: [
    {
      name: 'senderName',
      type: 'text',
      required: true,
      label: 'Sender Name',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'subject',
      type: 'text',
      required: true,
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
    },
    {
      name: 'submissionDate',
      type: 'date',
      required: true,
      defaultValue: () => new Date(),
      label: 'Submission Date',
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Read', value: 'read' },
        { label: 'Responded', value: 'responded' },
        { label: 'Archived', value: 'archived' },
      ],
    },
  ],
  timestamps: true,
}
