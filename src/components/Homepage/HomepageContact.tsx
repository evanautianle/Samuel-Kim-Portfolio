import { ContactCTA } from '@/components/DesignSystem/ContactCTA'
import { Container } from '@/components/DesignSystem/Layout'
import type { SiteSetting } from '@/payload-types'

interface HomepageContactProps {
  settings: SiteSetting | null
}

export function HomepageContact({ settings }: HomepageContactProps) {
  const email = settings?.email?.trim()

  return (
    <section id="contact" aria-label="Contact" className="border-t border-[#303030] bg-[#101010] px-5 py-16 text-[#F5F3EF] sm:px-8 sm:py-24">
      <Container size="lg">
        {email ? (
          <>
            <ContactCTA
              href={`mailto:${email}`}
              title="Have a story in mind?"
              description="For collaborations, questions, or a good conversation, get in touch."
              linkText="Send an email"
            />
            <p className="mt-5 text-center font-label text-sm text-[#A5A5A5]">
              <a
                href={`mailto:${email}`}
                className="underline decoration-[#B78A63] underline-offset-4 hover:text-[#F5F3EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B78A63]"
              >
                {email}
              </a>
            </p>
          </>
        ) : (
          <div className="rounded-lg border border-[#303030] bg-[#1B1B1B] p-6 sm:p-10">
            <h2 className="font-heading text-3xl">Get in touch</h2>
            <p className="mt-3 font-body text-[#A5A5A5]">Contact details will appear here soon.</p>
          </div>
        )}
      </Container>
    </section>
  )
}
