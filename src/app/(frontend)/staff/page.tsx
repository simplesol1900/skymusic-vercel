import { redirect } from 'next/navigation'
import { staffAuth } from '@/lib/app-auth'
import { createBlogPost, createGalleryImage, logoutStaff } from './actions'

export default async function StaffDashboard({
  searchParams,
}: {
  searchParams: Promise<{ success?: string }>
}) {
  const user = await staffAuth.currentUser()
  if (!user) redirect('/staff/login')
  const { success } = await searchParams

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
    </main>
  )
}
