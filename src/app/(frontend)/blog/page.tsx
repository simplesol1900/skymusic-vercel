import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import skyMusicLogo from '@/assets/sky-music-logo.jpg'
import { getBlogPosts } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blog | Sky Music & Emerald Label',
  description: 'Stories, announcements, performances and insights from Sky Music & Emerald Label.',
}

const formatDate = (value?: string | null) =>
  value
    ? new Intl.DateTimeFormat('en-NG', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date(value))
    : 'Sky Music editorial'

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <main className="editorial-page">
      <header className="gallery-nav shell">
        <Link className="brand" href="/" aria-label="Sky Music & Emerald Label home">
          <Image src={skyMusicLogo} alt="Sky Music" priority />
        </Link>
        <nav aria-label="Blog navigation">
          <Link href="/">Home</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/#contact">Contact</Link>
          <Link className="gallery-nav__staff" href="/staff/login">
            Staff login
          </Link>
        </nav>
      </header>

      <section className="editorial-hero shell">
        <div className="section-kicker section-kicker--dark">
          <span>Journal</span>
          Stories from Sky Music
        </div>
        <div className="editorial-hero__grid">
          <h1>
            Music, people and <em>ideas in motion.</em>
          </h1>
          <p>
            News, performances, creative insights and stories from across Sky Music & Emerald Label.
          </p>
        </div>
      </section>

      <section className="blog-content shell" aria-label="Latest blog posts">
        {posts.length > 0 ? (
          <div className="blog-grid">
            {posts.map((post, index) => {
              const media = typeof post.featuredImage === 'object' ? post.featuredImage : null
              if (!media?.url) return null

              return (
                <article
                  className={index === 0 ? 'blog-card blog-card--featured' : 'blog-card'}
                  key={post.id}
                >
                  <Link className="blog-card__image" href={`/blog/${post.slug}`}>
                    <Image
                      src={media.url}
                      alt={media.alt || post.title}
                      fill
                      sizes={
                        index === 0
                          ? '(max-width: 800px) 100vw, 66vw'
                          : '(max-width: 800px) 100vw, 40vw'
                      }
                    />
                  </Link>
                  <div className="blog-card__copy">
                    <div className="blog-card__meta">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <time dateTime={post.publishedAt || post.createdAt}>
                        {formatDate(post.publishedAt || post.createdAt)}
                      </time>
                    </div>
                    <h2>
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p>{post.excerpt}</p>
                    <Link className="blog-card__read" href={`/blog/${post.slug}`}>
                      Read story
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="gallery-empty">
            <span>Blog coming soon</span>
            <h2>The first story is being written.</h2>
            <p>Publish images, announcements and articles from the protected Admin area.</p>
            <div className="gallery-empty__actions">
              <Link href="/">Return home</Link>
              <Link href="/staff/login">Staff login</Link>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}
