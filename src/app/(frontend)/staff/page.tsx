import { redirect } from 'next/navigation'
import { staffAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import {
  createBlogPost,
  createGalleryImage,
  deleteBlogPost,
  deleteGalleryImage,
  logoutStaff,
} from './actions'
import { DeleteContentButton } from './DeleteContentButton'

export default async function StaffDashboard({
  searchParams,
}: {
  searchParams: Promise<{ success?: string }>
}) {
  const user = await staffAuth.currentUser()
  if (!user) redirect('/staff/login')
  const { success } = await searchParams
  const payload = await getPayloadClient()
  const [galleryEntries, blogPosts] = await Promise.all([
    payload.find({
      collection: 'gallery-entries',
      depth: 0,
      limit: 100,
      overrideAccess: false,
      sort: '-createdAt',
      user,
    }),
    payload.find({
      collection: 'posts',
      depth: 0,
      draft: true,
      limit: 100,
      overrideAccess: false,
      sort: '-createdAt',
      user,
    }),
  ])

  return (
    <main className="staff-dashboard">
      <header>
        <div>
          <span>Sky Music staff</span>
          <h1>Content studio</h1>
        </div>
        <form action={logoutStaff}>
          <button>Sign out</button>
        </form>
      </header>
      {success && <div className="staff-message">{success}</div>}
      <div className="staff-grid">
        <form className="staff-panel" action={createGalleryImage}>
          <span>Gallery</span>
          <h2>Upload an image</h2>
          <label>
            Title
            <input name="title" required />
          </label>
          <label>
            Caption
            <textarea name="caption" rows={4} />
          </label>
          <label>
            Image
            <input name="image" type="file" accept="image/*" required />
          </label>
          <label>
            Image description
            <input name="alt" required />
          </label>
          <button type="submit">Publish to gallery</button>
        </form>
        <form className="staff-panel" action={createBlogPost}>
          <span>Blog</span>
          <h2>Publish a story</h2>
          <label>
            Title
            <input name="title" required />
          </label>
          <label>
            Summary
            <textarea name="excerpt" rows={3} maxLength={320} required />
          </label>
          <label>
            Article
            <textarea name="content" rows={10} required />
          </label>
          <label>
            Featured image
            <input name="image" type="file" accept="image/*" required />
          </label>
          <label>
            Image description
            <input name="alt" required />
          </label>
          <button type="submit">Publish blog post</button>
        </form>
      </div>
      <section className="mx-auto mt-7 max-w-[1240px] border border-[#383631] bg-[#171714] p-7 sm:p-10">
        <div className="mb-7 border-b border-[#383631] pb-6">
          <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#dcae3f]">
            Manage published content
          </span>
          <h2 className="mt-3 font-['Italiana'] text-4xl font-normal">Delete content</h2>
          <p className="mt-3 max-w-2xl text-xs leading-6 text-[#9b978e]">
            Deleting an item removes it from the public site. Its upload is also removed when no
            other post or gallery entry uses it.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#eee9dd]">
              Gallery images
            </h3>
            {galleryEntries.docs.length > 0 ? (
              <ul className="grid gap-3">
                {galleryEntries.docs.map((entry) => (
                  <li
                    className="flex items-start justify-between gap-4 border border-[#383631] bg-[#10100f] p-4"
                    key={entry.id}
                  >
                    <div>
                      <p className="text-sm text-[#eee9dd]">{entry.title}</p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#77736c]">
                        Gallery
                      </p>
                    </div>
                    <DeleteContentButton
                      action={deleteGalleryImage}
                      id={String(entry.id)}
                      label={entry.title}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs leading-6 text-[#77736c]">No gallery images to delete.</p>
            )}
          </div>
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#eee9dd]">
              Blog posts
            </h3>
            {blogPosts.docs.length > 0 ? (
              <ul className="grid gap-3">
                {blogPosts.docs.map((post) => (
                  <li
                    className="flex items-start justify-between gap-4 border border-[#383631] bg-[#10100f] p-4"
                    key={post.id}
                  >
                    <div>
                      <p className="text-sm text-[#eee9dd]">{post.title}</p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#77736c]">
                        {post._status === 'published' ? 'Published' : 'Draft'}
                      </p>
                    </div>
                    <DeleteContentButton
                      action={deleteBlogPost}
                      id={String(post.id)}
                      label={post.title}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs leading-6 text-[#77736c]">No blog posts to delete.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
