import { Container } from '@/components/DesignSystem/Layout'
import { safeMediaUrl } from '@/components/DesignSystem/EmbeddedMedia'
import { ProjectCard } from '@/components/DesignSystem/MediaComponents'
import type { Media } from '@/payload-types'
import { FileText } from 'lucide-react'
import { StillsGallery, type StillImage } from './StillsGallery'

export interface FeaturedProject {
  id: string
  title?: string | null
  category?: string | null
  thumbnail?: string | Media | null
  year?: number | null
  synopsis?: string | null
  youtubeUrl?: string | null
  screenplayPdf?: string | Media | null
}

interface FeaturedProjectsProps {
  projects: FeaturedProject[]
  id: string
  title: string
  description: string
}

export function FeaturedProjects({ projects, id, title, description }: FeaturedProjectsProps) {
  const stillImages: StillImage[] = id === 'stills' ? projects.flatMap((project) => {
    const image = typeof project.thumbnail === 'object' ? project.thumbnail : null
    const variants = [image?.sizes?.thumbnail, image?.sizes?.small, image?.sizes?.medium, image?.sizes?.large, image?.sizes?.xlarge]
    const widths = new Map<number, string>()
    for (const variant of variants) {
      if (variant?.url && variant.width) {
        widths.set(variant.width, variant.url.replace(/[,\s]/g, encodeURIComponent))
      }
    }
    const srcSet = Array.from(widths, ([width, url]) => `${url} ${width}w`).join(', ') || undefined
    return image?.url
      ? [{
          key: project.id,
          src: image.url,
          thumbnailSrc: image.sizes?.small?.url || image.sizes?.thumbnail?.url || image.url,
          srcSet,
          year: project.year,
          description: project.synopsis,
        }]
      : []
  }) : []

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${id === 'writing' ? 'bg-[#151515]' : 'bg-[#101010]'} ${id !== 'short-films' ? 'border-t border-[#303030]' : ''} py-16 text-[#F5F3EF] sm:py-24`}
    >
      {id === 'short-films' && <span id="work" />}
      <Container size="xl">
        <div className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-label text-xs uppercase tracking-[0.28em] text-[#B78A63]">
              Selected work
            </p>
            <h2
              id={`${id}-title`}
              className="font-heading text-3xl font-medium sm:text-5xl"
            >
              {title}
            </h2>
          </div>
          <p className="max-w-[24rem] font-body text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
            {description}
          </p>
        </div>

        {id === 'stills' && stillImages.length > 0 ? (
          <StillsGallery images={stillImages} />
        ) : id !== 'stills' && projects.length > 0 ? (
          <ul className={`grid list-none grid-cols-1 gap-x-7 p-0 md:grid-cols-2 lg:grid-cols-3 ${id === 'writing' ? 'gap-y-4' : 'gap-y-12'}`}>
            {projects.map((project) => {
              if (id === 'writing') {
                const pdfUrl = typeof project.screenplayPdf === 'object' && project.screenplayPdf
                  ? project.screenplayPdf.url
                  : null
                const href = pdfUrl && safeMediaUrl(pdfUrl) ? pdfUrl : project.youtubeUrl
                const content = (
                  <>
                    <FileText aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-[#B78A63]" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-heading text-lg text-[#F5F3EF]">{project.title}</h3>
                        {project.year != null && <span className="shrink-0 font-label text-sm text-[#A5A5A5]">{project.year}</span>}
                      </div>
                      <p className="mt-1 font-label text-xs uppercase tracking-wide text-[#A5A5A5]">{project.category || 'Writing'}</p>
                      {project.synopsis && <p className="mt-3 font-body text-sm leading-relaxed text-[#A5A5A5]">{project.synopsis}</p>}
                    </div>
                  </>
                )
                const cardClass = 'flex h-full gap-4 rounded-lg border border-[#303030] bg-[#171717] p-5'

                return (
                  <li key={project.id}>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className={`${cardClass} transition-colors hover:border-[#B78A63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B78A63]`}>
                        {content}
                      </a>
                    ) : <div className={cardClass}>{content}</div>}
                  </li>
                )
              }

              const thumbnail =
                project.thumbnail && typeof project.thumbnail === 'object'
                  ? project.thumbnail.url || undefined
                  : undefined

              return (
                <li key={project.id}>
                  <ProjectCard
                    title={project.title || 'Project'}
                    category={project.category || 'Project'}
                    thumbnail={thumbnail}
                    year={project.year ?? undefined}
                    href={project.youtubeUrl || undefined}
                  />
                  {project.synopsis && (
                    <p className="mt-3 font-body text-sm leading-relaxed text-[#A5A5A5]">
                      {project.synopsis}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="border-t border-[#303030] py-8 font-body text-[#A5A5A5]" role="status">
            Projects will appear here soon.
          </p>
        )}
      </Container>
    </section>
  )
}
