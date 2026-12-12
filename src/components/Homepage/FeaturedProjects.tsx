import { Container } from '@/components/DesignSystem/Layout'
import { ProjectCard } from '@/components/DesignSystem/MediaComponents'
import type { Media } from '@/payload-types'

export interface FeaturedProject {
  id: string
  title: string
  category?: string | null
  thumbnail?: string | Media | null
  year?: number | null
  synopsis?: string | null
  youtubeUrl?: string | null
}

interface FeaturedProjectsProps {
  projects: FeaturedProject[]
  id: string
  title: string
  description: string
}

export function FeaturedProjects({ projects, id, title, description }: FeaturedProjectsProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-[#101010] py-16 text-[#F5F3EF] sm:py-24"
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

        {projects.length > 0 ? (
          <ul className="grid list-none grid-cols-1 gap-x-7 gap-y-12 p-0 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const thumbnail =
                project.thumbnail && typeof project.thumbnail === 'object'
                  ? project.thumbnail.url || undefined
                  : undefined

              return (
                <li key={project.id}>
                  <ProjectCard
                    title={project.title}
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
