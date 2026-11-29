'use server'

import { redirect } from 'next/navigation'
import { staffAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'

const text = (formData: FormData, key: string, max = 5000) => {
  const value = formData.get(key)
  if (typeof value !== 'string') throw new Error(`${key} is required`)
  const cleaned = value.trim()
  if (!cleaned || cleaned.length > max) throw new Error(`${key} is invalid`)
  return cleaned
}

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const uploadFile = async (
  formData: FormData,
  user: NonNullable<Awaited<ReturnType<typeof staffAuth.currentUser>>>,
) => {
  const image = formData.get('image')
  if (!(image instanceof File) || image.size === 0 || !image.type.startsWith('image/')) {
    throw new Error('A valid image is required')
  }
  if (image.size > 10 * 1024 * 1024) throw new Error('Image must be under 10MB')

  const payload = await getPayloadClient()
  return payload.create({
    collection: 'media',
    overrideAccess: false,
    user,
    data: { alt: text(formData, 'alt', 180) },
    file: {
      data: Buffer.from(await image.arrayBuffer()),
      mimetype: image.type,
      name: image.name,
      size: image.size,
    },
  })
}

export async function setupStaff(formData: FormData) {
  const payload = await getPayloadClient()
  const { totalDocs } = await payload.count({
    collection: 'staff-users',
    overrideAccess: true,
  })
  if (totalDocs > 0) redirect('/staff/login')

  const username = text(formData, 'username', 80)
  const email = text(formData, 'email', 180)
  const password = text(formData, 'password', 200)
  if (password.length < 12) redirect('/staff/setup?error=Password+must+be+at+least+12+characters')

  await payload.create({
    collection: 'staff-users',
    overrideAccess: false,
    data: {
      name: text(formData, 'name', 120),
      username,
      email,
      password,
    },
  })
  await staffAuth.login(username, password)
  redirect('/staff')
}

export async function loginStaff(formData: FormData) {
  try {
    await staffAuth.login(text(formData, 'username', 80), text(formData, 'password', 200))
  } catch {
    redirect('/staff/login?error=Invalid+username+or+password')
  }
  redirect('/staff')
}

export async function logoutStaff() {
  await staffAuth.logout()
  redirect('/staff/login')
}

export async function createGalleryImage(formData: FormData) {
  const user = await staffAuth.currentUser()
  if (!user) redirect('/staff/login')
  const media = await uploadFile(formData, user)
  const payload = await getPayloadClient()
  await payload.create({
    collection: 'gallery-entries',
    overrideAccess: false,
    user,
    data: {
      title: text(formData, 'title', 180),
      caption:
        typeof formData.get('caption') === 'string' ? String(formData.get('caption')).trim() : '',
      image: media.id,
    },
  })
  redirect('/staff?success=Gallery+image+published')
}

export async function createBlogPost(formData: FormData) {
  const user = await staffAuth.currentUser()
  if (!user) redirect('/staff/login')
  const media = await uploadFile(formData, user)
  const body = text(formData, 'content', 30000)
  const title = text(formData, 'title', 180)
  const payload = await getPayloadClient()

  await payload.create({
    collection: 'posts',
    draft: false,
    overrideAccess: false,
    user,
    data: {
      title,
      slug: slugify(title),
      excerpt: text(formData, 'excerpt', 320),
      featuredImage: media.id,
      _status: 'published',
      content: {
        root: {
          type: 'root',
          version: 1,
          children: body.split(/\n\n+/).map((paragraph) => ({
            type: 'paragraph',
            version: 1,
            children: [
              {
                type: 'text',
                version: 1,
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: paragraph,
              },
            ],
            direction: null,
            format: '',
            indent: 0,
            textFormat: 0,
            textStyle: '',
          })),
          direction: null,
          format: '',
          indent: 0,
        },
      },
    },
  })
  redirect('/staff?success=Blog+post+published')
}
