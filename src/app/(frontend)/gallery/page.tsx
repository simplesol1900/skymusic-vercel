import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import skyMusicLogo from '@/assets/sky-music-logo.jpg'
import { getGalleryEntries } from '@/lib/gallery'

export const metadata: Metadata = {
  title: 'Gallery | Sky Music & Emerald Label',
  description:
    'Explore performances, productions, events and memorable moments from Sky Music & Emerald Label.',
}

export default async function GalleryPage() {
  const entries = await getGalleryEntries()

  return (
    <main className="gallery-page">
      <header className="gallery-nav shell">
        <Link className="brand" href="/" aria-label="Sky Music & Emerald Label home">
          <Image src={skyMusicLogo} alt="Sky Music" priority />
        </Link>
        <nav aria-label="Gallery navigation">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
          <Link className="gallery-nav__staff" href="/staff/login">
            Staff login
          </Link>
        </nav>
      </header>

      <section className="gallery-hero shell">
        <div className="section-kicker section-kicker--dark">
          <span>Gallery</span>
          Music in motion
        </div>
        <div className="gallery-hero__grid">
          <h1>
            Moments that make the <em>music live.</em>
          </h1>
          <p>Performances, productions, events and the people behind Sky Music & Emerald Label.</p>
        </div>
      </section>

      <section className="gallery-content shell" aria-label="Sky Music image gallery">
        {entries.length > 0 ? (
          <div className="gallery-grid">
            {entries.map((entry, index) => {
              const media = typeof entry.image === 'object' ? entry.image : null
              if (!media?.url) return null

              return (
                <figure
                  className={`gallery-card ${index % 5 === 0 ? 'gallery-card--wide' : ''}`}
                  key={entry.id}
                >
                  <div className="gallery-card__image">
                    <Image
                      src={media.url}
                      alt={media.alt || entry.title}
                      fill
                      sizes={
                        index % 5 === 0
                          ? '(max-width: 700px) 100vw, 66vw'
                          : '(max-width: 700px) 100vw, 33vw'
                      }
                    />
                  </div>
                  <figcaption>
                    <div>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {entry.eventDate && (
                        <time dateTime={entry.eventDate}>
                          {new Intl.DateTimeFormat('en-NG', {
                            month: 'short',
                            year: 'numeric',
                          }).format(new Date(entry.eventDate))}
                        </time>
                      )}
                    </div>
                    <h2>{entry.title}</h2>
                    {entry.caption && <p>{entry.caption}</p>}
                  </figcaption>
                </figure>
              )
            })}
          </div>
        ) : (
          <div className="gallery-empty">
            <span>Gallery coming soon</span>
            <h2>New moments are being prepared.</h2>
            <p>Visit again soon to see photos from our performances, events and productions.</p>
            <div className="gallery-empty__actions">
              <Link href="/">Return home</Link>
              <Link href="/staff/login">Staff login</Link>
            </div>
          </div>
        )}
      </section>

      <footer className="gallery-footer">
        <div className="shell">
          <span>Sky Music & Emerald Label</span>
          <Link href="/">Back to home</Link>
        </div>
      </footer>
    </main>
  )
}
