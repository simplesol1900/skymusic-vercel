import { revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionConfig,
} from 'payload'

const refreshGalleryAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  if (!req.context.disableRevalidate) {
    revalidateTag('gallery', { expire: 0 })
  }
  return doc
}

const refreshGalleryAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  if (!req.context.disableRevalidate) {
    revalidateTag('gallery', { expire: 0 })
  }
  return doc
}

export const GalleryEntries: CollectionConfig = {
  slug: 'gallery-entries',
  labels: {
    singular: 'Gallery image',
    plural: 'Gallery images',
  },
  admin: {
    useAsTitle: 'title',
    group: 'Website',
    description: 'Upload and arrange images shown on the public gallery page.',
    defaultColumns: ['title', 'image', 'eventDate', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: ({ req }) =>
      req.user?.collection === 'admins' || req.user?.collection === 'staff-users',
    update: ({ req }) =>
      req.user?.collection === 'admins' || req.user?.collection === 'staff-users',
    delete: ({ req }) =>
      req.user?.collection === 'admins' || req.user?.collection === 'staff-users',
  },
  hooks: {
    afterChange: [refreshGalleryAfterChange],
    afterDelete: [refreshGalleryAfterDelete],
  },
  fields: [
    {
      name: '_order',
      type: 'text',
      admin: {
        hidden: true,
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'caption',
      type: 'textarea',
    },
    {
      name: 'eventDate',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
  ],
}
