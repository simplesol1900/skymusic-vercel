import path from 'path'
import fs from 'fs'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { cloudStoragePlugin } from '@payloadcms/plugin-cloud-storage'
import { put, del } from '@vercel/blob'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { fileURLToPath } from 'url'
import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { GalleryEntries } from './collections/GalleryEntries'
import { Posts } from './collections/Posts'
import { StaffUsers } from './collections/StaffUsers'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const blobStoreId = process.env.BLOB_READ_WRITE_TOKEN?.split('_')[3] || ''
const blobBaseUrl = blobStoreId
  ? `https://${blobStoreId}.public.blob.vercel-storage.com`
  : ''

const vercelBlobAdapter = () => ({
  name: 'vercel-blob',
  async handleUpload({ file, prefix = '' }: { file: any; prefix?: string }) {
    const key = path.posix.join(prefix, file.filename)
    const body =
      file.data ||
      file.buffer ||
      (file.tempFilePath ? fs.readFileSync(file.tempFilePath) : null)

    if (!body) {
      throw new Error('No file buffer/data provided to handleUpload')
    }

    const blob = await put(key, body, {
      access: 'public',
      contentType: file.mimeType,
      token: process.env.BLOB_READ_WRITE_TOKEN,
      addRandomSuffix: true,
    })

    file.filename = path.posix.basename(new URL(blob.url).pathname)
    return { url: blob.url }
  },
  async deleteFile({ doc, filename: fileToDelete }: { doc: any; filename: string }) {
    if (doc?.url) {
      await del(doc.url, { token: process.env.BLOB_READ_WRITE_TOKEN }).catch(() => {})
    } else if (fileToDelete && blobBaseUrl) {
      await del(`${blobBaseUrl}/${fileToDelete}`, {
        token: process.env.BLOB_READ_WRITE_TOKEN,
      }).catch(() => {})
    }
  },
  staticHandler() {
    return new Response(null, { status: 404 })
  },
})

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || process.env.DATABASE_URL || '',
    },
    push: true,
  }),
  editor: lexicalEditor({}),
  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en: adminLanguage },
  },
  collections: [Admins, Media, Folders, Tags, GalleryEntries, Posts, StaffUsers],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },
  plugins: [
    cloudStoragePlugin({
      collections: {
        media: {
          adapter: vercelBlobAdapter,
          disableLocalStorage: true,
          generateFileURL: ({ filename: f, prefix = '' }: { filename: string; prefix?: string }) => {
            const key = path.posix.join(prefix, f)
            return blobBaseUrl ? `${blobBaseUrl}/${key}` : `/${key}`
          },
        },
      },
    }),
  ],
})
)

