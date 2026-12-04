import { Container } from '@/components/DesignSystem/Layout'
import type { SiteSetting } from '@/payload-types'

interface CreativeInterestsProps {
  settings: SiteSetting | null
}

export function CreativeInterests({ settings }: CreativeInterestsProps) {
  const interests = settings?.creativeInterests
    ?.map(({ interest }) => interest?.trim())
    .filter((interest): interest is string => Boolean(interest))

  return (
    <section
      id="interests"
      aria-labelledby="creative-interests-title"
      className="border-y border-[#303030] bg-[#181818] py-14 text-[#F5F3EF] sm:py-20"
    >
      <Container size="xl">
        <div className="grid gap-7 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:items-center">
          <div>
            <p className="mb-3 font-label text-xs uppercase tracking-[0.28em] text-[#B78A63]">
              Beyond the frame
            </p>
            <h2 id="creative-interests-title" className="font-heading text-3xl font-medium sm:text-4xl">
              Creative interests
            </h2>
          </div>
          {interests?.length ? (
            <ul className="flex list-none flex-wrap gap-3 p-0" aria-label="Creative interests">
              {interests.map((interest, index) => (
                <li
                  key={`${interest}-${index}`}
                  className="rounded-full border border-[#49433D] px-4 py-2 font-label text-sm text-[#D8D5D0] sm:px-5 sm:py-2.5"
                >
                  {interest}
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-body text-[#A5A5A5]" role="status">
              Creative interests will appear here soon.
            </p>
          )}
        </div>
      </Container>
    </section>
  )
}
