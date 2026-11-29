'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import skyMusicLogo from '@/assets/sky-music-logo.jpg'

const services = [
  {
    number: '01',
    title: 'Music Production & Record Label Services',
    items: [
      'Professional music production',
      'Artist management and development',
      'Record label services',
      'Music recording and studio sessions',
      'Audio mixing and mastering',
      'Music arrangement and composition',
      'Music post-production',
      'Live band management',
      'Artist branding and development',
    ],
  },
  {
    number: '02',
    title: 'Audio Engineering & Sound Solutions',
    items: [
      'Professional audio engineering and live sound engineering',
      'Sound system design and configuration',
      'Public Address (PA) system solutions',
      'Audio system installation',
      'Sound reinforcement solutions',
      'Acoustic and audio consultation',
      'Church and auditorium sound solutions',
    ],
  },
  {
    number: '03',
    title: 'Studio Design & Installation',
    items: [
      'Professional recording studio design',
      'Studio construction and setup',
      'Acoustic treatment and soundproofing',
      'Studio equipment installation',
      'Home and commercial studio solutions',
      'Recording and broadcast environment setup',
    ],
  },
  {
    number: '04',
    title: 'Musical & Audio Equipment Rental',
    items: [
      'Rental of professional sound equipment and musical instruments',
      'Public Address systems, speakers, amplifiers and mixing consoles',
      'Microphones and recording equipment',
      'Stage lighting and event production equipment',
      'Equipment support for churches, concerts and corporate events',
    ],
  },
  {
    number: '05',
    title: 'Sales of Musical Equipment',
    items: [
      'Professional audio equipment and musical instruments',
      'Studio recording equipment',
      'Speakers, amplifiers and mixing consoles',
      'Stage and entertainment equipment',
      'Audio and music production accessories',
    ],
  },
  {
    number: '06',
    title: 'Equipment Repairs & Maintenance',
    items: [
      'Musical and audio equipment repairs',
      'Audio equipment servicing',
      'Amplifier and speaker repairs',
      'Mixing console servicing',
      'Preventive equipment maintenance',
      'Technical troubleshooting and support',
    ],
  },
  {
    number: '07',
    title: 'Custom Audio Fabrication',
    items: [
      'Custom audio equipment fabrication',
      'Speaker cabinet design and fabrication',
      'Specialised audio solutions',
      'Custom equipment housing',
      'Audio system modifications and configurations',
    ],
  },
  {
    number: '08',
    title: 'Entertainment & Event Production',
    items: [
      'Concert and live show production',
      'Corporate event sound production',
      'Church events and musical programmes',
      'Stage and sound management',
      'Live band and musical entertainment',
      'Event technical production and stage lighting',
    ],
  },
  {
    number: '09',
    title: 'Training & Certification Academy',
    items: [
      'Music production and audio engineering training',
      'Live sound engineering',
      'Studio recording techniques',
      'Music equipment operation',
      'Music technology education',
      'Practical technical skills development',
      'Professional training and certification programmes',
    ],
  },
  {
    number: '10',
    title: 'Podcast & Broadcast Solutions',
    items: [
      'Podcast studio setup, recording and production',
      'Radio and broadcast audio solutions',
      'Voice-over recording',
      'Audio editing and post-production',
      'Broadcast equipment installation',
      'Professional audio consultation',
    ],
  },
  {
    number: '11',
    title: 'Church Audio Consultation',
    items: [
      'Church sound system consultation and design',
      'Sound equipment selection and procurement',
      'Installation and configuration',
      'Technical training for church media teams',
      'Audio system optimisation',
      'Church auditorium sound management',
    ],
  },
]

const values = [
  [
    'Professionalism',
    'We maintain professional standards in every project and service we deliver.',
  ],
  ['Quality', 'We are committed to providing reliable products, services and technical solutions.'],
  [
    'Innovation',
    'We embrace new ideas, technologies and creative approaches to improve our services.',
  ],
  ['Integrity', 'We believe in honesty, transparency and responsible business relationships.'],
  [
    'Creativity',
    'We encourage musical expression, originality and the development of emerging talents.',
  ],
  [
    'Customer Satisfaction',
    "Our clients' needs and satisfaction remain central to our operations.",
  ],
]

const initiatives = [
  {
    title: 'SING OUT NIGERIA',
    year: 'Established in 2020',
    text: 'A musical competition initiative created to discover, showcase and celebrate talented singers. The platform gives aspiring and emerging vocalists opportunities to demonstrate their abilities, gain exposure, develop their musical careers and connect with the wider entertainment industry.',
  },
  {
    title: 'CHOIR FEST',
    year: 'Musical gathering',
    text: 'A musical gathering and entertainment initiative designed to celebrate choral music, encourage musical excellence and provide choirs with a platform to showcase their talents. The programme promotes musical creativity, collaboration, unity and appreciation of choral performances.',
  },
  {
    title: 'GRACIAS',
    year: 'Entertainment show',
    text: "One of Sky Music's entertainment show initiatives, created to provide an engaging musical and entertainment experience while celebrating creativity, talent and quality musical performances.",
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

function SoundMark() {
  return (
    <span className="sound-mark" aria-hidden="true">
      {[13, 24, 34, 20, 29, 14, 36, 23, 16].map((height, index) => (
        <i key={`${height}-${index}`} style={{ height }} />
      ))}
    </span>
  )
}

export default function SkyMusicSite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openService, setOpenService] = useState(0)

  return (
    <main>
      <section className="hero" id="home">
        <div className="hero__glow hero__glow--one" />
        <div className="hero__glow hero__glow--two" />
        <header className="nav shell">
          <a className="brand" href="#home" aria-label="Sky Music & Emerald Label home">
            <Image src={skyMusicLogo} alt="Sky Music" priority />
          </a>
          <button
            className="menu-button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'nav__links nav__links--open' : 'nav__links'}>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>
            <a href="#initiatives" onClick={() => setMenuOpen(false)}>
              Initiatives
            </a>
            <Link href="/gallery" onClick={() => setMenuOpen(false)}>
              Gallery
            </Link>
            <Link href="/blog" onClick={() => setMenuOpen(false)}>
              Blog
            </Link>
            <Link className="nav__staff" href="/staff/login" onClick={() => setMenuOpen(false)}>
              Staff login
            </Link>
            <a className="nav__contact" href="#contact" onClick={() => setMenuOpen(false)}>
              Contact us <ArrowIcon />
            </a>
          </nav>
        </header>

        <div className="hero__content shell">
          <div className="hero__copy">
            <div className="eyebrow">
              <span>Sky music & emerald</span>
              <i />
              <span>Lagos, Nigeria</span>
            </div>
            <h1>
              Excellence in <em>Music, Sound,</em> Entertainment & Technology
            </h1>
            <p>
              More Than Music. Excellence in Sound. Innovation in Entertainment.
              <br />
              Creating Opportunities. Developing Talents. Delivering Excellence.
            </p>
            <div className="hero__actions">
              <a className="button button--gold" href="#services">
                Explore our services <ArrowIcon />
              </a>
              <a className="text-link" href="#about">
                Discover our story
              </a>
            </div>
          </div>
          <div className="hero__logo-wrap">
            <div className="hero__logo-ring" />
            <Image src={skyMusicLogo} alt="Sky Music gold logo" priority />
            <div className="hero__established">
              <span>Established</span>
              <strong>2019</strong>
            </div>
          </div>
        </div>
        <div className="hero__ticker" aria-label="Company service areas">
          <div>
            <span>Music Production</span>
            <i />
            <span>Audio Engineering</span>
            <i />
            <span>Entertainment</span>
            <i />
            <span>Equipment</span>
            <i />
            <span>Training</span>
            <i />
            <span>Event Production</span>
          </div>
        </div>
      </section>

      <section className="about section shell" id="about">
        <div className="section-kicker">
          <span>01</span>
          About Sky Music & Emerald Label
        </div>
        <div className="about__grid">
          <div className="about__heading">
            <SoundMark />
            <h2>
              Built to move the <em>industry forward.</em>
            </h2>
          </div>
          <div className="about__copy">
            <p className="lead">
              Sky Music & Emerald Label is an independent music label, publishing and promotion
              company dedicated to discovering, developing and promoting musical talents while
              delivering professional solutions across the music and entertainment industry.
            </p>
            <p>
              Our areas of operation include music production, artist management, music publishing,
              artist promotion, audio engineering, studio services, sound equipment rental and
              sales, equipment maintenance, event production and music training.
            </p>
            <p>
              Through our entertainment initiatives, including SING OUT Nigeria, Choir Fest and
              Gracias, alongside our Sky Music Event branch in Ogun State, we create platforms that
              celebrate musical excellence, promote emerging talents and expand opportunities within
              the entertainment industry.
            </p>
            <p>
              Driven by creativity, innovation and professionalism, we are committed to advancing
              music, empowering artists and delivering quality entertainment solutions.
            </p>
            <p className="about__tagline">
              SKY MUSIC & EMERALD LABEL – More Than Music. Excellence in Sound. Innovation in
              Entertainment.
            </p>
          </div>
        </div>
        <div className="about__stats">
          <div>
            <strong>2019</strong>
            <span>Operations commenced</span>
          </div>
          <div>
            <strong>11</strong>
            <span>Core service areas</span>
          </div>
          <div>
            <strong>2</strong>
            <span>States of operation</span>
          </div>
          <div>
            <strong>Sky</strong>
            <span>Music & Emerald Label</span>
          </div>
        </div>
      </section>

      <section className="purpose section">
        <div className="shell purpose__grid">
          <article>
            <span>Our vision</span>
            <h3>Internationally recognised.</h3>
            <p>
              To become a leading and internationally recognised music, entertainment and audio
              technology company, providing innovative solutions, developing musical talents and
              creating opportunities for individuals and organisations within the global
              entertainment industry.
            </p>
          </article>
          <article>
            <span>Our mission</span>
            <h3>Exceptional solutions.</h3>
            <p>
              To deliver exceptional music, sound, entertainment and technical solutions through
              professionalism, innovation, affordability and quality service delivery. We are
              committed to empowering artists, supporting churches, equipping entertainment
              professionals and providing reliable musical infrastructure while creating platforms
              that discover, develop and celebrate musical talents.
            </p>
          </article>
        </div>
      </section>

      <section className="services section shell" id="services">
        <div className="section-kicker">
          <span>02</span>
          Our core services
        </div>
        <div className="services__heading">
          <h2>
            Complete solutions for <em>sound & entertainment.</em>
          </h2>
          <p>
            Creativity, technical expertise, professional service delivery and a commitment to
            excellence.
          </p>
        </div>
        <div className="service-list">
          {services.map((service, index) => (
            <article
              className={openService === index ? 'service service--open' : 'service'}
              key={service.title}
            >
              <button
                onClick={() => setOpenService(openService === index ? -1 : index)}
                aria-expanded={openService === index}
              >
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <i>{openService === index ? '−' : '+'}</i>
              </button>
              <div className="service__details">
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="initiatives section" id="initiatives">
        <div className="shell">
          <div className="section-kicker section-kicker--dark">
            <span>03</span>
            Entertainment initiatives
          </div>
          <div className="initiatives__heading">
            <h2>
              Platforms where talent can <em>shine.</em>
            </h2>
            <p>
              Beyond commercial music and technical services, Sky Music & Emerald Label contributes
              to the development and promotion of musical talents through competitions, festivals
              and entertainment programmes.
            </p>
          </div>
          <div className="initiative-grid">
            {initiatives.map((initiative, index) => (
              <article key={initiative.title}>
                <div className="initiative__number">{String(index + 1).padStart(2, '0')}</div>
                <span>{initiative.year}</span>
                <h3>{initiative.title}</h3>
                <p>{initiative.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="values section shell">
        <div className="section-kicker">
          <span>04</span>
          Our core values
        </div>
        <div className="values__layout">
          <div>
            <h2>
              The standards behind <em>every project.</em>
            </h2>
            <p>
              Quality music and entertainment require more than talent; they require the right
              equipment, technical expertise, professional management and an environment that
              supports creativity.
            </p>
          </div>
          <div className="values__list">
            {values.map(([title, text], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="operations section">
        <div className="shell operations__grid">
          <div>
            <div className="section-kicker section-kicker--dark">
              <span>05</span>
              Operations & leadership
            </div>
            <h2>
              Lagos roots.
              <br />
              <em>Growing reach.</em>
            </h2>
          </div>
          <div className="operations__cards">
            <article>
              <span>Founder</span>
              <h3>Mr. Oluwole Akinpelu Omosebi</h3>
              <p>
                His vision led to the establishment of a company focused on providing quality
                musical services, professional equipment solutions and entertainment opportunities.
              </p>
            </article>
            <article>
              <span>Additional branch</span>
              <h3>Sky Music Event – Ogun State</h3>
              <p>
                Established to extend the company's event production and entertainment services into
                Ogun State, focusing on professional sound solutions, musical equipment, event
                support and entertainment production.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="shell contact__grid">
          <div>
            <div className="section-kicker section-kicker--dark">
              <span>06</span>
              Start a conversation
            </div>
            <h2>
              Let's create something <em>excellent.</em>
            </h2>
            <p>
              Professional music, sound, entertainment and technical solutions from Lagos, Nigeria.
            </p>
          </div>
          <div className="contact__details">
            <a href="mailto:Info@skymusic.name.ng">
              <span>Email</span>
              <strong>Info@skymusic.name.ng</strong>
              <ArrowIcon />
            </a>
            <a href="mailto:contact@skymusic.name.ng">
              <span>Email</span>
              <strong>contact@skymusic.name.ng</strong>
              <ArrowIcon />
            </a>
            <a href="tel:08179392025">
              <span>Telephone</span>
              <strong>081-7939-2025</strong>
              <ArrowIcon />
            </a>
            <a href="tel:08168641392">
              <span>Telephone</span>
              <strong>08168641392</strong>
              <ArrowIcon />
            </a>
            <a
              href="https://youtube.com/@skymusic_ng?si=KkB-EBuMjzvz_hHH"
              target="_blank"
              rel="noreferrer"
            >
              <span>YouTube</span>
              <strong>@skymusic_ng</strong>
              <ArrowIcon />
            </a>
            <a
              href="https://www.instagram.com/skymusic_emerald?dlrf=MWk3azB1cnJzaXkzMQ=="
              target="_blank"
              rel="noreferrer"
            >
              <span>Instagram</span>
              <strong>@skymusic_emerald</strong>
              <ArrowIcon />
            </a>
            <a
              href="https://www.tiktok.com/@skymusic2019?_r=1&_t=ZS-9BLeEtzF28H"
              target="_blank"
              rel="noreferrer"
            >
              <span>TikTok</span>
              <strong>@skymusic2019</strong>
              <ArrowIcon />
            </a>
            <a href="https://x.com/SkyMusicEmerald" target="_blank" rel="noreferrer">
              <span>Twitter</span>
              <strong>@SkyMusicEmerald</strong>
              <ArrowIcon />
            </a>
            <a href="https://www.facebook.com/share/1CGsePL3qQ/" target="_blank" rel="noreferrer">
              <span>Facebook</span>
              <strong>Sky Music & Emerald Label</strong>
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="shell footer__top">
          <Image src={skyMusicLogo} alt="Sky Music" />
          <p>Sky Music & Emerald Label</p>
          <a href="#home">Back to top ↑</a>
        </div>
        <div className="shell footer__bottom">
          <span>Sky Music & Emerald Label</span>
          <span>Lagos State, Nigeria</span>
          <span>Music · Entertainment · Audio Engineering · Equipment · Event Production</span>
        </div>
        <div className="shell footer__credit">
          <a href="https://powergraphmedia.com.ng" target="_blank" rel="noreferrer">
            Powered by PowerGraph Media
          </a>
        </div>
      </footer>
    </main>
  )
}
