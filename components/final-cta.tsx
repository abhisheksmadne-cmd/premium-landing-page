export function FinalCta() {
  return (
    <section
      id="contact"
      className="film-grain relative overflow-hidden border-t border-border"
    >
      <div className="absolute inset-0 bg-background" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-36 text-center lg:px-10">
        <span className="text-sm tracking-[0.3em] uppercase text-primary">
          START A CONVERSATION
        </span>

        <h2 className="mt-8 text-balance text-4xl font-light leading-[1.1] tracking-tight text-foreground md:text-6xl">
          Let's create something
          <br />
          people remember.
        </h2>

        <p className="mx-auto mt-10 max-w-2xl text-xl leading-9 text-muted-foreground">
          Whether you're building a brand, documenting a legacy or launching
          something new, we'd love to hear about your project.
        </p>

        <div className="mt-14 flex flex-col items-center gap-6">

          <a
            href="mailto:abhishek@firstembers.in"
            className="group inline-flex items-center justify-center gap-3 bg-primary px-10 py-4 text-sm tracking-[0.18em] text-primary-foreground transition-all duration-300 hover:gap-5"
          >
            START A CONVERSATION
            <span>&rarr;</span>
          </a>

          <div className="space-y-2 text-center">

            <a
              href="mailto:abhishek@firstembers.in"
              className="block text-lg text-muted-foreground transition-colors hover:text-primary"
            >
              abhishek@firstembers.in
            </a>

            <a
              href="https://wa.me/919307169165"
              className="block text-lg text-muted-foreground transition-colors hover:text-primary"
            >
              WhatsApp · +91 93071 69165
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3 lg:px-10">

        <div>
          <h3 className="text-lg tracking-[0.25em] text-foreground">
            FIRST EMBERS
          </h3>

          <p className="mt-4 max-w-xs leading-7 text-muted-foreground">
            Stories People Remember.
          </p>
        </div>

        <div>
          <h4 className="text-sm tracking-[0.25em] text-primary">
            NAVIGATION
          </h4>

          <div className="mt-6 space-y-3">

            <a href="/#services" className="block hover:text-primary">
              Services
            </a>

            <a href="/#process" className="block hover:text-primary">
              Process
            </a>

            <a href="/#founder" className="block hover:text-primary">
              Founder
            </a>

            <a href="/investment" className="block hover:text-primary">
              Investment
            </a>
          </div>
        </div>

        <div>

          <h4 className="text-sm tracking-[0.25em] text-primary">
            CONTACT
          </h4>

          <div className="mt-6 space-y-3">

            <p>abhishek@firstembers.in</p>

            <p>+91 93071 69165</p>

            <p>Mumbai | Pune, Maharashtra</p>

          </div>

        </div>

      </div>

      <div className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} First Embers. All rights reserved.
      </div>
    </footer>
  )
}