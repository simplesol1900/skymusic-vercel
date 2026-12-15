'use server'
import { put } from '@vercel/blob'
import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { staffAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'

export type DeleteActionState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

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

const documentID = (formData: FormData) => {
  const value = formData.get('id')
  if (typeof value !== 'string') return null
  const cleaned = value.trim()
  return cleaned && cleaned.length <= 100 && /^[a-zA-Z0-9_-]+$/.test(cleaned) ? cleaned : null
}

const relationshipID = (value: unknown) => {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object' && 'id' in value) {
    const id = value.id
    return typeof id === 'string' ? id : null
  }
  return null
}

const removeMediaWhenUnused = async (
  mediaID: string,
  user: NonNullable<Awaited<ReturnType<typeof staffAuth.currentUser>>>,
) => {
  const payload = await getPayloadClient()
  const [galleryReferences, postReferences] = await Promise.all([
    payload.count({
      collection: 'gallery-entries',
      overrideAccess: false,
      user,
      where: { image: { equals: mediaID } },
    }),
    payload.count({
      collection: 'posts',
      overrideAccess: false,
      user,
      where: { featuredImage: { equals: mediaID } },
    }),
  ])

  if (galleryReferences.totalDocs === 0 && postReferences.totalDocs === 0) {
    await payload.delete({
      collection: 'media',
      id: mediaID,
      overrideAccess: false,
      user,
    })
  }
}

const uploadFile = async (
  formData: FormData,
  user: NonNullable<Awaited<ReturnType<typeof staffAuth.currentUser>>>,
) => {
  const image = formData.get('image')
  if (!(image instanceof File) || image.size === 0 || !image.type.startsWith('image/')) {
    throw new Error('A valid image is required')
  }
  if (image.size > 10 * 1024 * 1024) throw new Error('Image must be under 10MB')

  const safeName = (image.name || 'upload.jpg').replace(/[^a-zA-Z0-9._-]/g, '-')
  const blob = await put(safeName, Buffer.from(await image.arrayBuffer()), {
    access: 'public',
    contentType: image.type,
    token: process.env.BLOB_READ_WRITE_TOKEN,
    addRandomSuffix: true,
  })

  const payload = await getPayloadClient()
  return payload.create({
    collection: 'media',
    overrideAccess: false,
    user,
    data: {
      alt: text(formData, 'alt', 180),
      url: blob.url,
      filename: safeName,
      mimeType: image.type,
      filesize: image.size,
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
  updateTag('gallery')
  redirect('/staff?success=Gallery+image+published')
}

export async function createBlogPost(formData: FormData) {
  const user = await staffAuth.currentUser()
  if (!user) redirect('/staff/login')
  const media = await uploadFile(formData, user)
  const body = text(formData, 'content', 30000)
  const title = text(formData, 'title', 180)
  const payload = await getPayloadClient()

  const post = await payload.create({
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
  updateTag('blog-posts')
  updateTag(`blog-post:${post.slug}`)
  redirect('/staff?success=Blog+post+published')
}

export async function deleteGalleryImage(
  _state: DeleteActionState,
  formData: FormData,
): Promise<DeleteActionState> {
  const user = await staffAuth.currentUser()
  if (!user) return { status: 'error', message: 'Your session expired. Sign in again.' }

  const id = documentID(formData)
  if (!id) return { status: 'error', message: 'The gallery image could not be identified.' }

  try {
    const payload = await getPayloadClient()
    const entry = await payload.findByID({
      collection: 'gallery-entries',
      id,
      depth: 0,
      overrideAccess: false,
      user,
    })
    const mediaID = relationshipID(entry.image)

    await payload.delete({
      collection: 'gallery-entries',
      id,
      overrideAccess: false,
      user,
    })
    updateTag('gallery')

    if (mediaID) {
      try {
        await removeMediaWhenUnused(mediaID, user)
      } catch {
        // The public record is deleted even if a shared or unavailable upload is retained.
      }
    }

    return { status: 'success', message: 'Gallery image deleted.' }
  } catch {
    return { status: 'error', message: 'Unable to delete this gallery image.' }
  }
}

export async function deleteBlogPost(
  _state: DeleteActionState,
  formData: FormData,
): Promise<DeleteActionState> {
  const user = await staffAuth.currentUser()
  if (!user) return { status: 'error', message: 'Your session expired. Sign in again.' }

  const id = documentID(formData)
  if (!id) return { status: 'error', message: 'The blog post could not be identified.' }

  try {
    const payload = await getPayloadClient()
    const post = await payload.findByID({
      collection: 'posts',
      id,
      depth: 0,
      overrideAccess: false,
      user,
    })
    const mediaID = relationshipID(post.featuredImage)
    const slug = post.slug

    await payload.delete({
      collection: 'posts',
      id,
      overrideAccess: false,
      user,
    })
    updateTag('blog-posts')
    if (slug) updateTag(`blog-post:${slug}`)

    if (mediaID) {
      try {
        await removeMediaWhenUnused(mediaID, user)
      } catch {
        // The public record is deleted even if a shared or unavailable upload is retained.
      }
    }

    return { status: 'success', message: 'Blog post deleted.' }
  } catch {
    return { status: 'error', message: 'Unable to delete this blog post.' }
  }
}
