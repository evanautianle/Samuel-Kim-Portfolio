# Design System Documentation

## Overview

The Samuel Kim Portfolio design system establishes a consistent visual foundation for a film-focused creative portfolio. It combines elegant typography with a sophisticated dark aesthetic, centered around the craft of filmmaking.

---

## Color Palette

All colors are defined in the Tailwind configuration and global CSS variables.

### Core Colors

| Token | Value | Usage |
|-------|-------|-------|
| **Background** | `#101010` | Primary background, page base |
| **Secondary Background** | `#1B1B1B` | Cards, panels, secondary surfaces |
| **Primary Text** | `#F5F3EF` | All body text, main content |
| **Secondary Text** | `#A5A5A5` | Labels, captions, metadata |
| **Accent** | `#B78A63` | Interactive elements, highlights, links |
| **Border** | `#303030` | Dividers, borders, subtle separators |

### Usage Examples

```tsx
// Background
<div className="bg-background">Dark background</div>

// Text
<p className="text-text">Primary text</p>
<p className="text-text-secondary">Secondary text</p>

// Accent
<button className="bg-accent text-background">Call to action</button>
<a className="text-accent">Interactive link</a>
```

---

## Typography

The system uses three distinct font families optimized for different purposes.

### Font Families

| Font | Family | Purpose | Weights |
|------|--------|---------|---------|
| **Playfair Display** | Serif | Headings, titles, impact | 400–900 |
| **Inter** | Sans-serif | Body text, long-form content | 400–700 |
| **DM Sans** | Sans-serif | Labels, UI text, metadata | 400–700 |

### Font Variables

```css
/* CSS Variables for font families */
--font-playfair: 'Playfair Display', serif;
--font-inter: 'Inter', sans-serif;
--font-dm-sans: 'DM Sans', sans-serif;
```

### Type Scale

| Size | CSS Class | Usage |
|------|-----------|-------|
| **6xl** | `text-6xl` | Main page titles (3.75rem) |
| **5xl** | `text-5xl` | Section headings (3rem) |
| **4xl** | `text-4xl` | Subsection titles (2.25rem) |
| **3xl** | `text-3xl` | Card headings (1.875rem) |
| **2xl** | `text-2xl` | Subheadings (1.5rem) |
| **xl** | `text-xl` | Emphasis text (1.25rem) |
| **lg** | `text-lg` | Larger body text (1.125rem) |
| **base** | `text-base` | Body text (1rem) |
| **sm** | `text-sm` | Small text, labels (0.875rem) |
| **xs** | `text-xs` | Captions, metadata (0.75rem) |

### Typography Components

#### Heading
Semantic heading component with responsive scaling.

```tsx
import { Heading } from '@/components/DesignSystem'

<Heading level="h1">Main Page Title</Heading>
<Heading level="h2">Section Title</Heading>
<Heading level="h3">Subsection</Heading>
```

#### Paragraph
Text component with size and color variants.

```tsx
import { Paragraph } from '@/components/DesignSystem'

<Paragraph>Default body text</Paragraph>
<Paragraph size="lg">Larger text</Paragraph>
<Paragraph secondary>Secondary text color</Paragraph>
```

#### Label & Caption
Small text for UI labels and metadata.

```tsx
import { Label, Caption } from '@/components/DesignSystem'

<Label>Field Label</Label>
<Caption>Supporting text</Caption>
```

---

## Spacing Scale

Consistent spacing creates visual rhythm and hierarchy.

| Token | Value | Usage |
|-------|-------|-------|
| xs | 0.25rem (4px) | Tight spacing, icons |
| sm | 0.5rem (8px) | Small gaps |
| md | 1rem (16px) | Standard gap |
| lg | 1.5rem (24px) | Section spacing |
| xl | 2rem (32px) | Medium gaps |
| 2xl | 3rem (48px) | Large sections |
| 3xl | 4rem (64px) | Generous spacing |
| 4xl | 6rem (96px) | Page sections |

### Section Spacing

```tsx
import { Section } from '@/components/DesignSystem'

<Section spacing="compact">Minimal padding</Section>
<Section spacing="normal">Standard padding</Section>
<Section spacing="spacious">Generous padding</Section>
```

---

## Component Library

### Layout Components

#### Container
Responsive content container with max-width constraints.

```tsx
import { Container } from '@/components/DesignSystem'

<Container size="lg">
  {/* Content */}
</Container>
```

**Sizes:** `sm` (2xl), `md` (4xl), `lg` (6xl), `xl` (7xl)

#### Section
Full-width section wrapper with customizable spacing.

```tsx
<Section spacing="normal">
  <Container>
    {/* Content */}
  </Container>
</Section>
```

#### Grid
Responsive grid layout with column and gap options.

```tsx
import { Grid } from '@/components/DesignSystem'

<Grid cols={3} gap="lg">
  <div>Column 1</div>
  <div>Column 2</div>
  <div>Column 3</div>
</Grid>
```

**Props:**
- `cols`: 1, 2, 3, or 4 columns
- `gap`: `sm`, `md`, or `lg`

#### Card
Flexible container for grouped content.

```tsx
import { Card } from '@/components/DesignSystem'

<Card variant="default">Content</Card>
<Card variant="outline">Content</Card>
<Card variant="elevated">Content</Card>
```

#### Divider
Horizontal separator line.

```tsx
import { Divider } from '@/components/DesignSystem'

<Divider />
```

### Interactive Components

#### Button
Primary action button with variants and sizes.

```tsx
import { Button } from '@/components/DesignSystem'

<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="accent">Accent</Button>
<Button variant="ghost">Ghost</Button>

<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

#### TextLink
Semantic link component for text content.

```tsx
import { TextLink } from '@/components/DesignSystem'

<TextLink href="/projects">View Projects</TextLink>
<TextLink variant="secondary">Secondary link</TextLink>
```

### Media-Specific Components

The project and media components take display-ready props rather than Payload documents.
Resolve populated media relationships to their URLs and alt text before rendering; relationships
may be IDs or null when they have not been populated. Only pass projects intended for public display.

#### ProjectGrid and ProjectCategoryFilter

`ProjectGrid` renders project previews and filters them by category on the client. Pass stable
IDs and an optional detail-page `href` for each project. Set `showFilter={false}` to display all
projects without the filter. `ProjectCategoryFilter` is also available as a controlled component
for custom client-side layouts; its empty-string value means all categories.

```tsx
<ProjectGrid projects={[
  { id: '1', title: 'Short Film', category: 'Fiction', href: '/projects/short-film' },
]} />
```

#### VideoEmbed, PDFViewer and ImageGallery

```tsx
<VideoEmbed url="https://youtu.be/abcdefghijk" title="Short film trailer" />
<PDFViewer url="/media/screenplay.pdf" title="Screenplay" />
<ImageGallery images={[{ src: '/media/still.jpg', alt: 'Crew on set', caption: 'Production' }]} />
```

Videos accept YouTube watch, short, embed, live and share URLs; invalid URLs display a fallback.
The PDF viewer includes a link for browsers that cannot display PDFs inline. Gallery captions are
optional; provide meaningful alt text for each image.

#### SocialLinks and ContactCTA

```tsx
<SocialLinks links={[{ platform: 'Instagram', url: 'https://instagram.com/example' }]} />
<ContactCTA href="/contact" title="Let's collaborate" />
```

Social links accept absolute HTTP(S) URLs and open in a new tab. Provide the destination to
`ContactCTA`; it does not create a contact page or submit a form.

#### ProjectCard
Displays a project with thumbnail, title, and metadata.

```tsx
import { ProjectCard } from '@/components/DesignSystem'

<ProjectCard
  title="Short Film Title"
  category="Fiction"
  thumbnail="/images/project.jpg"
  year={2024}
/>
```

#### TimelineItem
Represents a timeline entry with organization and dates.

```tsx
import { TimelineItem } from '@/components/DesignSystem'

<TimelineItem
  title="Position Title"
  organisation="Organization Name"
  startDate="2023-01"
  endDate="2024-01"
  current={false}
  description="Role description"
/>
```

#### AwardBadge
Displays an award or achievement.

```tsx
import { AwardBadge } from '@/components/DesignSystem'

<AwardBadge
  awardName="Best Short"
  festival="Film Festival Name"
  year={2024}
  type="winner"
/>
```

**Types:** `selection`, `nomination`, `winner`, `achievement`

#### ContactForm
Fully styled contact form component.

```tsx
import { ContactForm } from '@/components/DesignSystem'

<ContactForm
  onSubmit={(data) => {
    // Handle form submission
    console.log(data)
  }}
/>
```

---

## Transitions & Animations

Consistent animation duration throughout the system.

| Token | Duration | Usage |
|-------|----------|-------|
| fast | 150ms | Quick interactions |
| normal | 300ms | Standard transitions |
| slow | 500ms | Emphasis animations |

### Common Transitions

```tsx
// Hover state
<div className="transition-colors duration-normal hover:text-accent">
  Hover text
</div>

// Scale effect
<div className="transition-transform duration-normal group-hover:scale-105">
  Hover scale
</div>

// Background transition
<div className="transition-all duration-normal hover:bg-background-secondary">
  Background change
</div>
```

---

## Usage Guidelines

### Semantic HTML
Always use semantic HTML elements:
- `<section>` for major content areas
- `<article>` for standalone content
- `<header>` and `<footer>` for page regions
- `<nav>` for navigation

### Accessibility
- Use `aria-label` for icon-only buttons
- Ensure sufficient color contrast (WCAG AA minimum)
- Keyboard navigation support on all interactive elements
- Semantic headings hierarchy (h1 → h2 → h3, etc.)

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- Use responsive utilities: `md:text-2xl`, `lg:grid-cols-3`

### Best Practices
1. **Use design system components** instead of inline styles
2. **Maintain consistent spacing** using the spacing scale
3. **Limit custom colors** to design tokens only
4. **Test readability** on actual target devices
5. **Prioritize performance** for media-heavy portfolio content

---

## Implementation Checklist

- [x] Color palette defined in Tailwind config
- [x] Google Fonts imported and configured
- [x] Typography components created
- [x] Layout components created
- [x] Interactive components created
- [x] Media-specific components created
- [x] CSS variables defined
- [x] Design system exported from index

---

## Next Steps

1. Build page templates using these components
2. Create project showcase pages
3. Build timeline/experience pages
4. Implement contact form integration
5. Add interactive gallery components
6. Build award/achievement showcase
