import type { SiteSetting } from '@/payload-types'
import { Media } from '@/components/Media'

interface HeroProps {
  settings: SiteSetting | null
}

export function Hero({ settings }: HeroProps) {
  const heroImage =
    settings?.heroImage && typeof settings.heroImage === 'object' ? settings.heroImage : null

  return (
    <section
      id="home"
      aria-labelledby="homepage-hero-title"
      className="relative isolate flex min-h-[min(82vh,52rem)] items-end overflow-hidden bg-[#101010] text-[#F5F3EF]"
    >
      {heroImage && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Media
            className="h-full w-full"
            fill
            priority
            resource={heroImage}
            imgClassName="object-cover object-center opacity-70"
          />
        </div>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101010] via-[#101010]/55 to-[#101010]/10"
      />
      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pb-24 lg:px-12">
        <p className="mb-5 font-label text-xs uppercase tracking-[0.3em] text-[#D0A47E] sm:text-sm">
          {settings?.professionalTitle || 'Film · Story · Craft'}
        </p>
        <h1
          id="homepage-hero-title"
          className="max-w-[56rem] font-heading text-5xl font-semibold leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl"
        >
          {settings?.fullName || 'Stories made for the screen'}
        </h1>
        <p className="mt-7 max-w-[36rem] font-body text-base leading-relaxed text-[#D8D5D0] sm:text-lg">
          A portfolio of films, ideas, and the work behind them.
        </p>
      </div>
      <span
        aria-hidden="true"
        className="absolute bottom-8 right-5 hidden font-label text-xs uppercase tracking-[0.24em] text-white/60 sm:block lg:right-12"
      >
        Selected work
      </span>
    </section>
  )
}
