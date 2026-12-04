import React from 'react'
import {
  ExperiencePreview,
  FeaturedProjects,
  Hero,
  HomepageContact,
  Introduction,
} from '@/components/Homepage'
import { getHomepageData } from '@/utilities/getHomepageData'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const { settings, projects, entries } = await getHomepageData()
  const sections = ['short-films', 'writing', 'stills'] as const
  const unassigned = projects.filter((project) =>
    !sections.some((section) => project.portfolioSections?.includes(section)),
  )

  return (
    <main data-theme="dark">
      <Hero settings={settings} />
      <Introduction settings={settings} />
      <FeaturedProjects
        id="short-films"
        title="Short Films"
        description="Stories told through film."
        projects={projects.filter((project) => project.portfolioSections?.includes('short-films')).slice(0, 6)}
      />
      <FeaturedProjects
        id="writing"
        title="Writing"
        description="Screenplays, scripts, and other writing."
        projects={projects.filter((project) => project.portfolioSections?.includes('writing')).slice(0, 6)}
      />
      <FeaturedProjects
        id="stills"
        title="Stills"
        description="Photography, design, and visual work."
        projects={projects.filter((project) => project.portfolioSections?.includes('stills')).slice(0, 6)}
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
