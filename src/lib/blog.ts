import { unstable_cache } from 'next/cache'
import { findBySlug, getPayloadClient } from '@/lib/payload'

export const getBlogPosts = unstable_cache(
  async () => {
    try {
      const payload = await getPayloadClient()
      const result = await payload.find({
        collection: 'posts',
        depth: 1,
        limit: 100,
        overrideAccess: false,
        sort: '-publishedAt',
      })

      return result.docs
    } catch {
      return []
    }
  },
  ['blog-posts-v2'],
  {
    revalidate: false,
    tags: ['blog-posts'],
  },
)

export async function getBlogPost(slug: string) {
  return unstable_cache(
    async () => {
      try {
        return await findBySlug('posts', slug, { depth: 1 })
      } catch {
        return null
      }
    },
    ['blog-post-v2', slug],
    {
      revalidate: false,
      tags: ['blog-posts', `blog-post:${slug}`],
    },
  )()
}
