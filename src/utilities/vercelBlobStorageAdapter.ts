import { StorageAdapter } from 'payload'
import { put, del } from '@vercel/blob'

export const vercelBlobStorage = (): StorageAdapter => {
  const token = process.env.BLOB_READ_WRITE_TOKEN

  if (!token) {
    console.warn('BLOB_READ_WRITE_TOKEN not set, using local storage fallback')
    return {
      name: 'vercel-blob-disabled',
      async handleDelete() {
        // No-op
      },
      async handleSave({ file }) {
        return { url: file.name }
      },
      async handleRetrieve({ filename }) {
        return `/media/${filename}`
      },
    }
  }

  return {
    name: 'vercel-blob',

    async handleSave({ file, filename }) {
      try {
        const path = `media/${filename}`
        const buffer = await file.arrayBuffer()
        
        const blob = await put(path, buffer, {
          access: 'public',
          token,
        })

        return {
          url: blob.url,
          size: buffer.byteLength,
        }
      } catch (error) {
        console.error('Error saving to Vercel Blob:', error)
        throw error
      }
    },

    async handleDelete({ filename }) {
      try {
        const path = `media/${filename}`
        await del(path, { token })
      } catch (error) {
        console.error('Error deleting from Vercel Blob:', error)
        // Don't throw - deletion failures shouldn't break the app
      }
    },

    async handleRetrieve({ filename }) {
      try {
        return `https://blob.vercelusercontent.com/media/${filename}`
      } catch (error) {
        console.error('Error retrieving from Vercel Blob:', error)
        throw error
      }
    },
  }
}
