import RichText from '@/components/RichText'
import { Container } from '@/components/DesignSystem/Layout'
import type { SiteSetting } from '@/payload-types'
import { CreativeInterests } from './CreativeInterests'

interface IntroductionProps {
  settings: SiteSetting | null
}

export function Introduction({ settings }: IntroductionProps) {
  const introduction = settings?.homepageIntroduction || settings?.biography

  return (
    <section
      id="introduction"
      aria-labelledby="homepage-introduction-title"
      className="border-b border-[#303030] bg-[#151515] py-16 text-[#F5F3EF] sm:py-24"
    >
      <Container size="md" className="max-w-[56rem]">
        <div className="grid gap-8 sm:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] sm:gap-14">
          <div>
            <p className="mb-4 font-label text-xs uppercase tracking-[0.28em] text-[#B78A63]">
              A little about the work
            </p>
            <h2
              id="homepage-introduction-title"
              className="font-heading text-3xl font-medium leading-tight sm:text-4xl"
            >
              On making things that move us.
            </h2>
          </div>
          <div className="font-body text-base leading-8 text-[#C8C5C0] sm:text-lg">
            {introduction ? (
              <RichText data={introduction} enableGutter={false} />
            ) : (
              <p>More about the work will appear here soon.</p>
            )}
          </div>
        </div>
      </Container>
      {settings?.creativeInterests?.some(({ interest }) => interest?.trim()) && (
        <CreativeInterests settings={settings} />
      )}
    </section>
  )
}
