import React from 'react'
import {
  ExperiencePreview,
  FeaturedProjects,
  Hero,
  HomepageContact,
  Introduction,
} from '@/components/Homepage'
import type { FeaturedProject } from '@/components/Homepage/FeaturedProjects'
import { getHomepageData } from '@/utilities/getHomepageData'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const { settings, projects, shortFilms, writing, stills, entries } = await getHomepageData()
  const sections = ['short-films', 'writing', 'stills'] as const
  const unassigned = projects.filter((project) =>
    !sections.some((section) => project.portfolioSections?.includes(section)),
  )
  const featured = (current: FeaturedProject[], section: (typeof sections)[number]) => {
    const items = [...current, ...projects.filter((project) => project.portfolioSections?.includes(section))]
      .sort((a, b) => (b.year ?? 0) - (a.year ?? 0))
    return section === 'stills' ? items : items.slice(0, 6)
  }

  return (
    <main data-theme="dark">
      <Hero settings={settings} />
      <Introduction settings={settings} />
      <FeaturedProjects
        id="short-films"
        title="Short Films"
        description="Stories told through film."
        projects={featured(shortFilms, 'short-films')}
      />
      <FeaturedProjects
        id="writing"
        title="Writing"
        description="Screenplays, scripts, and other writing."
        projects={featured(writing, 'writing')}
      />
      <FeaturedProjects
        id="stills"
        title="Stills"
        description="Photography, design, and visual work."
        projects={featured(stills, 'stills')}
      />
      {unassigned.length > 0 && (
        <FeaturedProjects
          id="other-work"
          title="More Work"
          description="Other featured projects."
          projects={unassigned.slice(0, 6)}
        />
      )}
      <ExperiencePreview entries={entries} />
      <HomepageContact settings={settings} />
    </main>
  )
}
