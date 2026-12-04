import React from 'react'

export interface SocialLink {
  platform: string
  url: string
}

export function SocialLinks({ links }: { links: SocialLink[] }) {
  const validLinks = links.filter(({ url, platform }) => {
    if (!platform.trim()) return false
    try {
      return ['https:', 'http:'].includes(new URL(url).protocol)
    } catch {
      return false
    }
  })
  if (!validLinks.length) return null

  return (
    <nav aria-label="Social media">
      <ul className="flex flex-wrap gap-4">
        {validLinks.map(({ platform, url }, index) => (
          <li key={`${platform}-${url}-${index}`}>
            <a className="font-label text-foreground underline underline-offset-4 hover:opacity-75" href={url} target="_blank" rel="noopener noreferrer">
              {platform}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
