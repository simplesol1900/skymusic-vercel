import type { CollectionConfig } from 'payload'

export const StaffUsers: CollectionConfig = {
  slug: 'staff-users',
  labels: {
    singular: 'Staff user',
    plural: 'Staff users',
  },
  admin: {
    hidden: true,
  },
  auth: {
    loginWithUsername: {
      allowEmailLogin: true,
      requireEmail: true,
      requireUsername: true,
    },
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    create: async ({ req }) => {
      const { totalDocs } = await req.payload.count({
        collection: 'staff-users',
        overrideAccess: true,
      })
      return totalDocs === 0
    },
    read: ({ req }) => {
      if (req.user?.collection !== 'staff-users') return false
      return { id: { equals: req.user.id } }
    },
    update: ({ req }) => {
      if (req.user?.collection !== 'staff-users') return false
      return { id: { equals: req.user.id } }
    },
    delete: () => false,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
  ],
}
