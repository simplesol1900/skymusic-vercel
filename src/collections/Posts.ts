import { revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionBeforeChangeHook,
  CollectionConfig,
} from 'payload'

const setPublishedAt: CollectionBeforeChangeHook = ({ data, originalDoc }) => {
  if (data._status === 'published' && !data.publishedAt && !originalDoc?.publishedAt) {
    data.publishedAt = new Date().toISOString()
  }
  return data
}

const refreshPostAfterChange: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
  if (!req.context.disableRevalidate) {
    revalidateTag('blog-posts', { expire: 0 })
    if (doc.slug) revalidateTag(`blog-post:${doc.slug}`, { expire: 0 })
    if (previousDoc?.slug && previousDoc.slug !== doc.slug) {
      revalidateTag(`blog-post:${previousDoc.slug}`, { expire: 0 })
    }
  }
  return doc
}

const refreshPostAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  if (!req.context.disableRevalidate) {
    revalidateTag('blog-posts', { expire: 0 })
    if (doc?.slug) revalidateTag(`blog-post:${doc.slug}`, { expire: 0 })
  }
  return doc
}

const canManageContent = ({ req }: { req: { user?: { collection?: string } | null } }) =>
  req.user?.collection === 'admins' || req.user?.collection === 'staff-users'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: 'Blog post',
    plural: 'Blog posts',
  },
  admin: {
    useAsTitle: 'title',
    group: 'Website',
    description: 'Write and publish image-led stories for the public blog.',
    defaultColumns: ['title', 'slug', '_status', 'publishedAt', 'updatedAt'],
  },
  access: {
    read: ({ req }) => {
      if (req.user?.collection === 'admins' || req.user?.collection === 'staff-users') {
        return true
      }
      return {
        _status: {
          equals: 'published',
        },
      }
    },
    create: canManageContent,
    update: canManageContent,
    delete: canManageContent,
  },
  versions: {
    drafts: true,
  },
  hooks: {
    beforeChange: [setPublishedAt],
    afterChange: [refreshPostAfterChange],
    afterDelete: [refreshPostAfterDelete],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'slug',
      useAsSlug: 'title',
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      maxLength: 320,
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
  ],
}
