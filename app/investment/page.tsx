import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/final-cta'

const services = [
  {
    title: 'Founder Story',
    price: '₹1.5L+',
    description:
      'Documentary-style films that introduce the people, values and journey behind your business.',
  },
  {
    title: 'Brand Film',
    price: '₹2.5L+',
    description:
      'Cinematic films that communicate your business, products and brand with clarity and purpose.',
  },
  {
    title: 'Documentary',
    price: '₹3L+',
    description:
      'Long-form storytelling that captures legacies, milestones and meaningful journeys.',
  },
  {
    title: 'Commercial',
    price: 'Custom Quote',
    description:
      'Campaign films built around your marketing goals, distribution and production requirements.',
  },
]

export default function InvestmentPage() {
  return (
    <>
      <SiteNav />

      <main className="bg-background pt-32">

        {/* Hero */}

        <section className="border-b border-border pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">

            <span className="text-sm tracking-[0.3em] uppercase text-primary">
              INVESTMENT
            </span>

            <h1 className="mt-6 text-5xl font-light leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
              Every story is different.
              <br />
              Every production is tailored.
            </h1>

            <p className="mt-10 max-w-3xl text-xl leading-9 text-muted-foreground">
              We believe in transparent conversations.
              Rather than asking you to contact us for pricing, we've shared the
              typical investment for our most common projects.
              Every proposal is tailored, but these figures should help you
              understand where most engagements begin.
            </p>

          </div>
        </section>

        {/* Pricing */}

        <section className="py-24">
          <div className="mx-auto grid max-w-7xl gap-px border border-border bg-border md:grid-cols-2">

            {services.map((service) => (
              <div
                key={service.title}
                className="bg-background p-10 transition-all duration-300 hover:bg-card"
              >
                <span className="text-xs tracking-[0.25em] uppercase text-primary">
                  Typical Investment
                </span>

                <h2 className="mt-4 text-4xl font-light text-foreground">
                  {service.title}
                </h2>

                <p className="mt-8 text-5xl font-light text-primary">
                  {service.price}
                </p>

                <p className="mt-8 leading-8 text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* What affects investment */}

        <section className="border-y border-border py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">

            <span className="text-sm tracking-[0.3em] uppercase text-primary">
              WHAT AFFECTS THE INVESTMENT
            </span>

            <h2 className="mt-6 text-4xl font-light md:text-5xl">
              Every production is built differently.
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-muted-foreground">
              Final investment depends on the creative ambition,
              production requirements and distribution needs of your project.
            </p>

            <div className="mt-16 grid gap-12 md:grid-cols-2">

              <div className="space-y-6 text-lg text-muted-foreground">
                <p>• Production scale</p>
                <p>• Number of shoot days</p>
                <p>• Crew size</p>
                <p>• Equipment requirements</p>
              </div>

              <div className="space-y-6 text-lg text-muted-foreground">
                <p>• Locations & travel</p>
                <p>• Motion graphics & animation</p>
                <p>• Deliverables</p>
                <p>• Licensing & music</p>
              </div>

            </div>

          </div>
        </section>

        {/* CTA */}

<section className="py-32">
  <div className="mx-auto max-w-5xl px-6 text-center">

    <h2 className="text-5xl font-light leading-tight md:text-6xl">
      Let's create something
      <br />
      people remember.
    </h2>

    <p className="mx-auto mt-10 max-w-2xl text-xl leading-9 text-muted-foreground">
      Whether you're launching a new brand, documenting a legacy or
      telling your company's story, I'd love to hear about your project.
    </p>

    <div className="mt-14 flex flex-col items-center gap-6">

      <a
        href="mailto:abhishek@firstembers.in"
        className="inline-flex items-center border border-border px-10 py-4 text-sm tracking-[0.2em] transition-all duration-300 hover:border-primary hover:text-primary"
      >
        EMAIL ABHISHEK
      </a>

      <div className="space-y-2 text-center">

        <a
          href="https://wa.me/919307169165"
          className="block text-lg text-muted-foreground transition-colors hover:text-primary"
        >
          WhatsApp: +91 93071 69165
        </a>

        <a
          href="tel:+919307169165"
          className="block text-lg text-muted-foreground transition-colors hover:text-primary"
        >
          Call: +91 93071 69165
        </a>

        <a
          href="mailto:abhishek@firstembers.in"
          className="block text-lg text-muted-foreground transition-colors hover:text-primary"
        >
          abhishek@firstembers.in
        </a>

      </div>

    </div>

  </div>
</section>

      </main>

      <SiteFooter />
    </>
  )
}