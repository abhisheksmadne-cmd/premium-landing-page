const services = [
  {
    id: '01',
    title: 'Brand Films',
    description:
      'Introduce your business through a film that builds credibility and clearly communicates who you are.',
  },
  {
    id: '02',
    title: 'Founder Stories',
    description:
      'Help customers connect with the people behind your business and the values that drive it.',
  },
  {
    id: '03',
    title: 'Commercials',
    description:
      'Creative campaigns designed to capture attention and inspire action across digital and traditional platforms.',
  },
  {
    id: '04',
    title: 'Corporate Films',
    description:
      'Professional films for presentations, recruitment, investor communication and company culture.',
  },
  {
    id: '05',
    title: 'Documentaries',
    description:
      'Long-form storytelling that preserves legacies, milestones and real-world impact.',
  },
]

export function Stories() {
  return (
    <section id="services" className="relative py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <span className="text-xs tracking-[0.25em] text-primary">
            WHAT WE DO
          </span>

          <h2 className="mt-6 text-balance text-4xl font-light leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Films that help businesses communicate better.
          </h2>

          <p className="mt-8 text-pretty text-lg leading-relaxed text-muted-foreground">
            Whether you're building trust, launching a product or telling your
            company's story, every film is crafted with purpose.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-card p-8 transition-colors duration-500 hover:bg-muted lg:p-10"
            >
              <span className="absolute inset-x-0 top-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />

              <div className="flex items-start justify-between">
                <span className="text-xs tracking-[0.25em] text-muted-foreground">
                  {service.id}
                </span>

                <span
                  aria-hidden
                  className="translate-x-2 text-primary opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                >
                  &rarr;
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-light tracking-tight text-foreground transition-transform duration-500 group-hover:-translate-y-1">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </article>
          ))}

          <div className="hidden bg-card lg:block" aria-hidden />
        </div>
      </div>
    </section>
  )
}