import React from 'react'

function youtubeVideoId(value: string): string | null {
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
    const host = url.hostname.toLowerCase()
    let id: string | null = null
    if (host === 'youtu.be') {
      id = url.pathname.split('/')[1]
    } else if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'www.youtube-nocookie.com'].includes(host)) {
      if (url.pathname === '/watch') id = url.searchParams.get('v')
      else if (/^\/(embed|shorts|live)\//.test(url.pathname)) id = url.pathname.split('/')[2]
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null
  } catch {
    return null
  }
}

export function VideoEmbed({ url, title }: { url: string; title: string }) {
  const id = youtubeVideoId(url)
  if (!id) return <p className="text-muted-foreground">Video unavailable.</p>

  return (
    <div className="aspect-video w-full overflow-hidden rounded-lg bg-background-secondary">
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  )
}

export function safeMediaUrl(value: string): boolean {
  if (value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\')) return true
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

export function PDFViewer({ url, title }: { url: string; title: string }) {
  if (!safeMediaUrl(url)) return <p className="text-muted-foreground">PDF unavailable.</p>

  return (
    <div className="space-y-3">
      <iframe className="h-[70vh] min-h-96 w-full rounded-lg border border-border" src={url} title={title} loading="lazy" />
      <a className="font-label text-foreground underline underline-offset-4" href={url} target="_blank" rel="noopener noreferrer">
        Open {title} in a new tab
      </a>
    </div>
  )
}

export interface GalleryImage {
  src: string
  alt: string
  caption?: string | null
}

export function ImageGallery({ images }: { images: GalleryImage[] }) {
  if (!images.length) return null
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <figure key={`${image.src}-${index}`}>
          <img src={image.src} alt={image.alt} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
          {image.caption && <figcaption className="mt-2 font-label text-sm text-muted-foreground">{image.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}
