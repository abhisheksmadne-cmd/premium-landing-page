const tags = [
  'Brand Films',
  'Commercials',
  'Documentaries',
]

export function Hero() {
  return (
    <section className="film-grain relative flex min-h-screen items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/20" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
        <div className="max-w-3xl">
          <p className="animate-fade-up flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.25em] text-muted-foreground">
            {tags.map((tag, i) => (
              <span key={tag} className="flex items-center gap-3">
                <span className="uppercase">{tag}</span>
                {i < tags.length - 1 && (
                  <span className="text-primary">&bull;</span>
                )}
              </span>
            ))}
          </p>

          <h1
  className="animate-fade-up mt-8 text-balance text-5xl font-light leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl"
  style={{ animationDelay: "0.1s" }}
>
  Every business
  <br />
  has a story.

  <span className="block mt-6 text-primary">
    Very few are remembered.
  </span>
</h1>

          <p
            className="animate-fade-up mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: '0.2s' }}
          >
            We help businesses communicate through thoughtful films that build trust, strengthen brands and leave lasting impressions.
          </p>

          <div
            className="animate-fade-up mt-12 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: '0.3s' }}
          >
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-3 bg-primary px-8 py-4 text-sm tracking-[0.15em] text-primary-foreground transition-all duration-300 hover:gap-5"
            >
             VIEW SERVICES
              <span aria-hidden className="transition-transform duration-300">
                &rarr;
              </span>
            </a>
            <a
              href="/investment"
              className="inline-flex items-center justify-center border border-border px-8 py-4 text-sm tracking-[0.15em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              INVESTMENT GUIDE
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
