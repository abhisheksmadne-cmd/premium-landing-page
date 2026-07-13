export function Founder() {
  return (
    <section id="founder" className="relative py-32 lg:py-40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">

        {/* Image */}
        <div className="film-grain relative overflow-hidden">
          <img
            src="/images/abhishek-founder.jpg"
            alt="Abhishek Madne, Founder of First Embers"
            className="aspect-[4/5] w-full object-cover grayscale"
          />
        </div>

        {/* Content */}
        <div>
          <span className="text-xs tracking-[0.25em] text-primary">
            OUR APPROACH
          </span>

          <h2 className="mt-6 text-balance text-4xl font-light leading-tight tracking-tight text-foreground md:text-5xl">
            Why First Embers?
          </h2>

          <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted-foreground">

            <p>
              Every business has a story. The challenge isn't having one, it's
              telling it in a way people remember.
            </p>

            <p>
              At First Embers, we combine cinematic storytelling with a practical
              understanding of business communication. Whether it's a brand film,
              founder story, documentary or commercial, every project is created
              to build trust, communicate clearly and leave a lasting impression.
            </p>

            <p>
              We don't believe beautiful visuals are enough. Every frame should
              help your audience understand who you are, why you matter and why
              they should choose you.
            </p>

          </div>

          <div className="mt-10">
            <p className="text-lg text-foreground">
              <strong>Abhishek Madne</strong>
            </p>

            <p className="mt-1 text-sm uppercase tracking-[0.25em] text-muted-foreground">
              Founder & Creative Director
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}