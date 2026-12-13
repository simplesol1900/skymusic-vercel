import { unstable_cache } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'

export const getGalleryEntries = unstable_cache(
  async () => {
    try {
      const payload = await getPayloadClient()
      const result = await payload.find({
        collection: 'gallery-entries',
        depth: 1,
        limit: 100,
        overrideAccess: false,
        sort: '_order',
      })

      return result.docs
    } catch {
      return []
    }
  },
  ['gallery-entries-v2'],
  {
    revalidate: false,
    tags: ['gallery'],
  },
)
