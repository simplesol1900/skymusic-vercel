import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import skyMusicLogo from '@/assets/sky-music-logo.jpg'
import { getBlogPost, getBlogPosts } from '@/lib/blog'

export async function generateStaticParams() {
  const posts = await getBlogPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) return {}

  const media = typeof post.featuredImage === 'object' ? post.featuredImage : null

  return {
    title: `${post.title} | Sky Music & Emerald Label`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: media?.url ? [media.url] : undefined,
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) notFound()

  const media = typeof post.featuredImage === 'object' ? post.featuredImage : null
  if (!media?.url) notFound()

  const date = post.publishedAt || post.createdAt

  return (
    <main className="editorial-page">
      <header className="gallery-nav shell">
        <Link className="brand" href="/" aria-label="Sky Music & Emerald Label home">
          <Image src={skyMusicLogo} alt="Sky Music" priority />
        </Link>
        <nav aria-label="Blog post navigation">
          <Link href="/">Home</Link>
          <Link href="/blog">All stories</Link>
          <Link href="/gallery">Gallery</Link>
          <Link className="gallery-nav__staff" href="/staff/login">
            Staff login
          </Link>
        </nav>
      </header>

      <article className="post shell">
        <header className="post__header">
          <Link href="/blog">Sky Music journal</Link>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <time dateTime={date}>
            {new Intl.DateTimeFormat('en-NG', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            }).format(new Date(date))}
          </time>
        </header>

        <div className="post__image">
          <Image
            src={media.url}
            alt={media.alt || post.title}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1240px"
          />
        </div>

        <div className="post__body">
          <RichText data={post.content} />
        </div>

        <footer className="post__footer">
          <span>Sky Music & Emerald Label</span>
          <Link href="/blog">Read more stories</Link>
        </footer>
      </article>
    </main>
  )
}
