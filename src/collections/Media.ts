import type { CollectionConfig } from 'payload'
import { revalidateTag } from 'next/cache'
import { createFolderField, createTagField } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    create: ({ req }) =>
      req.user?.collection === 'admins' || req.user?.collection === 'staff-users',
    update: ({ req }) =>
      req.user?.collection === 'admins' || req.user?.collection === 'staff-users',
    delete: ({ req }) =>
      req.user?.collection === 'admins' || req.user?.collection === 'staff-users',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'url',
      type: 'text',
      required: true,
    },
    {
      name: 'filename',
      type: 'text',
    },
    {
      name: 'mimeType',
      type: 'text',
    },
    {
      name: 'filesize',
      type: 'number',
    },
    createFolderField({ relationTo: 'folders' }),
    createTagField({ relationTo: 'tags' }),
  ],
  hooks: {
    afterChange: [
      ({ doc, req }) => {
        if (!req.context.disableRevalidate) {
          revalidateTag('gallery', { expire: 0 })
          revalidateTag('blog-posts', { expire: 0 })
        }
        return doc
      },
    ],
    afterDelete: [
      ({ doc, req }) => {
        if (!req.context.disableRevalidate) {
          revalidateTag('gallery', { expire: 0 })
          revalidateTag('blog-posts', { expire: 0 })
        }
        return doc
      },
    ],
  },
}
