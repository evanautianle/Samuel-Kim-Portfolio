'use client'

import React, { useState } from 'react'
import { Grid } from './Layout'
import { ProjectCard } from './MediaComponents'
import type { ProjectCardProps } from './MediaComponents'

export type ProjectPreview = Pick<ProjectCardProps, 'title' | 'category' | 'thumbnail' | 'year' | 'href'> & {
  id: string | number
}

interface ProjectCategoryFilterProps {
  categories: string[]
  value: string
  onChange: (category: string) => void
}

export function ProjectCategoryFilter({ categories, value, onChange }: ProjectCategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
      {['', ...categories.filter(Boolean)].map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={value === category}
          onClick={() => onChange(category)}
          className={`rounded border px-4 py-2 font-label text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B78A63] ${
            value === category
              ? 'border-[#B78A63] bg-[#B78A63] text-[#101010]'
              : 'border-[#303030] bg-[#1B1B1B] text-[#F5F3EF] hover:border-[#B78A63]'
          }`}
        >
          {category || 'All projects'}
        </button>
      ))}
    </div>
  )
}

interface ProjectGridProps {
  projects: ProjectPreview[]
  showFilter?: boolean
  className?: string
}

export function ProjectGrid({ projects, showFilter = true, className }: ProjectGridProps) {
  const [category, setCategory] = useState('')
  const categories = Array.from(new Set(projects.map((project) => project.category))).filter(Boolean)
  const selectedCategory = showFilter && categories.includes(category) ? category : ''
  const visible = selectedCategory
    ? projects.filter((project) => project.category === selectedCategory)
    : projects

  return (
    <div className={className}>
      {showFilter && categories.length > 0 && (
        <ProjectCategoryFilter categories={categories} value={selectedCategory} onChange={setCategory} />
      )}
      {visible.length ? (
        <Grid cols={3} gap="lg" className={showFilter && categories.length ? 'mt-8' : undefined}>
          {visible.map(({ id, ...project }) => <ProjectCard key={id} {...project} />)}
        </Grid>
      ) : (
        <p className="font-body text-muted-foreground" role="status">No projects to display.</p>
      )}
    </div>
  )
}
