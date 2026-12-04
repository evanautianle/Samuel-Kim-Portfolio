# Design System Quick Reference

## Component Usage Examples

### Basic Page Structure

```tsx
import {
  Container,
  Section,
  Heading,
  Paragraph,
  Grid,
  ProjectCard,
  Button,
} from '@/components/DesignSystem'

export default function ProjectsPage() {
  return (
    <Section spacing="spacious">
      <Container>
        <Heading level="h1">Featured Projects</Heading>
        <Paragraph secondary>Explore my creative works</Paragraph>

        <Grid cols={3} gap="lg" className="mt-12">
          <ProjectCard
            title="Short Film Title"
            category="Fiction"
            thumbnail="/images/project1.jpg"
            year={2024}
          />
          <ProjectCard
            title="Documentary"
            category="Documentary"
            thumbnail="/images/project2.jpg"
            year={2023}
          />
          <ProjectCard
            title="Experimental"
            category="Experimental"
            thumbnail="/images/project3.jpg"
            year={2023}
          />
        </Grid>
      </Container>
    </Section>
  )
}
```

### Experience/Timeline Section

```tsx
import { Container, Section, Heading, TimelineItem } from '@/components/DesignSystem'

export default function TimelinePage() {
  return (
    <Section spacing="normal">
      <Container size="md">
        <Heading level="h2" className="mb-8">
          Professional Journey
        </Heading>

        <div className="space-y-8">
          <TimelineItem
            title="Lead Filmmaker"
            organisation="Creative Studio"
            startDate="2023"
            current={true}
            description="Directing and producing original content"
          />
          <TimelineItem
            title="Film Student"
            organisation="University of Arts"
            startDate="2020"
            endDate="2023"
            description="BA Film Production"
          />
        </div>
      </Container>
    </Section>
  )
}
```

### Awards Section

```tsx
import { Container, Section, Heading, Grid, AwardBadge } from '@/components/DesignSystem'

export default function AwardsPage() {
  return (
    <Section spacing="normal">
      <Container>
        <Heading level="h2" className="mb-8">
          Awards & Recognition
        </Heading>

        <Grid cols={2} gap="md">
          <AwardBadge
            awardName="Best Short Film"
            festival="International Film Festival"
            year={2024}
            type="winner"
          />
          <AwardBadge
            awardName="Student Innovation Award"
            festival="Media Arts Festival"
            year={2023}
            type="selection"
          />
        </Grid>
      </Container>
    </Section>
  )
}
```

### Contact Section

```tsx
import { Container, Section, Heading, Paragraph, ContactForm } from '@/components/DesignSystem'

export default function ContactPage() {
  const handleSubmit = async (data) => {
    // Send to API or Payload CMS
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    console.log('Message sent:', await response.json())
  }

  return (
    <Section spacing="normal">
      <Container size="md">
        <Heading level="h2" className="mb-4">
          Get In Touch
        </Heading>
        <Paragraph secondary className="mb-8">
          Have a project in mind? Let's collaborate.
        </Paragraph>

        <ContactForm onSubmit={handleSubmit} />
      </Container>
    </Section>
  )
}
```

## Color Usage Patterns

### Text Hierarchy
```tsx
// H1 - Most important
<Heading level="h1" className="text-text">Main Title</Heading>

// Secondary text for context
<Paragraph secondary>Supporting information</Paragraph>

// Accent for emphasis or interactive elements
<Button>Call to Action</Button>
```

### Visual Separation
```tsx
// Cards for grouped content
<Card variant="default">
  <Heading level="h3">Section</Heading>
  <Paragraph>Content here</Paragraph>
</Card>

// Dividers for major sections
<Divider />

// Secondary background for large areas
<div className="bg-background-secondary p-8 rounded-lg">
  Content
</div>
```

## Responsive Design Patterns

### Mobile-First Grid
```tsx
// 1 column on mobile, 2 on tablet, 3 on desktop
<Grid cols={3} gap="lg">
  {/* items */}
</Grid>

// Equivalent to:
// grid-cols-1 md:grid-cols-2 lg:grid-cols-3
```

### Responsive Text
```tsx
// Font sizes adjust based on breakpoint
<Heading level="h1">
  {/* text-5xl on sm, text-6xl on md+ */}
</Heading>

// Manual control
<div className="text-lg md:text-2xl lg:text-3xl">
  Responsive text
</div>
```

### Responsive Spacing
```tsx
<Section spacing="normal">
  {/* py-12 on sm, py-16 on md+ */}
</Section>

<Container size="lg">
  {/* px-4 on sm, px-6 on md, px-8 on lg+ */}
</Container>
```

## Customization

### Custom Button Styling
```tsx
<Button variant="accent" className="uppercase tracking-wide">
  Custom Button
</Button>
```

### Custom Card Styling
```tsx
<Card variant="elevated" className="p-8 hover:shadow-xl transition-shadow">
  Featured Card
</Card>
```

### Custom Spacing
```tsx
<div className="mt-12 mb-8 md:mt-16 md:mb-12">
  Custom spacing
</div>
```

## Common Pitfalls

❌ **Don't:** Use inline colors instead of tokens
```tsx
<div className="text-red-500">Error</div>
```

✅ **Do:** Use design system tokens
```tsx
<Paragraph className="text-accent">Important message</Paragraph>
```

---

❌ **Don't:** Mix spacing systems
```tsx
<div style={{ padding: '20px' }}>Content</div>
```

✅ **Do:** Use Tailwind spacing utilities
```tsx
<div className="p-5">Content</div>
```

---

❌ **Don't:** Break typography hierarchy
```tsx
<div className="text-xs font-heading">Major Section</div>
```

✅ **Do:** Use semantic components
```tsx
<Heading level="h2">Major Section</Heading>
```

## Performance Tips

1. **Use Next.js Image** for media:
   ```tsx
   import Image from 'next/image'
   
   <Image
     src="/project.jpg"
     alt="Project"
     width={1200}
     height={600}
     className="rounded-lg"
   />
   ```

2. **Lazy load components** for below-fold content
3. **Optimize images** before uploading to Media collection
4. **Use CSS classes** instead of inline styles for better caching

## Accessibility Checklist

- [ ] All buttons have descriptive text
- [ ] Images have alt text
- [ ] Color is not the only way to convey information
- [ ] Text has sufficient contrast against background
- [ ] Interactive elements are keyboard accessible
- [ ] Heading hierarchy is maintained (h1 → h2 → h3)
- [ ] Forms have associated labels
- [ ] Skip navigation links if needed

---

For detailed component documentation, see [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md)
