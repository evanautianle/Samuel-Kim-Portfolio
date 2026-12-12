import { Container } from '@/components/DesignSystem/Layout'
import { TimelineItem } from '@/components/DesignSystem/MediaComponents'
import RichText from '@/components/RichText'
import type { Timeline } from '@/payload-types'

interface ExperiencePreviewProps {
  entries: Timeline[]
}

const formatDate = (date: string) => date.slice(0, 4)

export function ExperiencePreview({ entries }: ExperiencePreviewProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-preview-title"
      className="border-t border-[#303030] bg-[#151515] py-16 text-[#F5F3EF] sm:py-24"
    >
      <Container size="md" className="max-w-[56rem]">
        <div className="mb-10 sm:mb-14">
          <p className="mb-3 font-label text-xs uppercase tracking-[0.28em] text-[#B78A63]">
            The path so far
          </p>
          <h2 id="experience-preview-title" className="font-heading text-3xl font-medium sm:text-5xl">
            Experience
          </h2>
        </div>

        {entries.length > 0 ? (
          <ol className="m-0 list-none p-0">
            {entries.map((entry) => (
              <li key={entry.id}>
                <TimelineItem
                  title={entry.title}
                  organisation={entry.organisation}
                  startDate={formatDate(entry.startDate)}
                  endDate={entry.endDate ? formatDate(entry.endDate) : undefined}
                  current={Boolean(entry.currentPosition)}
                  className="pb-10"
                />
                {entry.description && (
                  <div className="mb-8 ml-8 max-w-[42rem] font-body text-sm leading-relaxed text-[#A5A5A5]">
                    <RichText data={entry.description} enableGutter={false} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className="border-t border-[#303030] py-8 font-body text-[#A5A5A5]" role="status">
            Experience details will appear here soon.
          </p>
        )}
      </Container>
    </section>
  )
}
