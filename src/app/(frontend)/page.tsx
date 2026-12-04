import React from 'react'
import {
  CreativeInterests,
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

  return (
    <main data-theme="dark">
      <Hero settings={settings} />
      <Introduction settings={settings} />
      <FeaturedProjects projects={projects} />
      <CreativeInterests settings={settings} />
      <ExperiencePreview entries={entries} />
      <HomepageContact settings={settings} />
    </main>
  )
}
