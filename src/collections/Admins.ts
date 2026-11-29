import type { Access, CollectionConfig } from 'payload'

const isPayloadAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const Admins: CollectionConfig = {
  slug: 'admins',
  access: {
    create: isPayloadAdmin,
    delete: isPayloadAdmin,
    read: isPayloadAdmin,
    update: isPayloadAdmin,
  },
  admin: {
    useAsTitle: 'email',
  },
  auth: {
    loginWithUsername: {
      allowEmailLogin: true,
      requireEmail: false,
      requireUsername: false,
    },
    lockTime: 10 * 60 * 1000,
    maxLoginAttempts: 5,
  },
  fields: [
    {
      name: 'username',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        description: 'Optional username for direct Payload Admin login.',
      },
    },
  ],
  versions: false,
}
