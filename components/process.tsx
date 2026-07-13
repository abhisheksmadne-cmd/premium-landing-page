const steps = [
  {
    id: '01',
    title: 'Understand',
    description:
      'We begin by understanding your business, goals, audience and what makes your story worth telling.',
  },
  {
    id: '02',
    title: 'Plan',
    description:
      'We develop the concept, script and production plan so every decision supports your business objectives.',
  },
  {
    id: '03',
    title: 'Produce',
    description:
      'Our team manages the entire shoot with professionalism, allowing you to focus on running your business.',
  },
  {
    id: '04',
    title: 'Deliver',
    description:
      'We edit, colour grade and refine every film before delivering ready-to-use versions for every platform.',
  },
]

export function Process() {
  return (
    <section
  id="process"
  className="relative border-y border-border py-32 lg:py-40"
>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <span className="text-xs tracking-[0.25em] text-primary">
            OUR PROCESS
          </span>
          <h2 className="mt-6 text-balance text-4xl font-light leading-tight tracking-tight text-foreground md:text-5xl">
            From conversation to final film.
          </h2>
        </div>

        <ol className="mt-20 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step) => (
            <li key={step.id} className="group relative">
              <div className="mb-6 h-px w-full bg-border">
                <div className="h-px w-0 bg-primary transition-all duration-700 group-hover:w-full" />
              </div>
              <span className="text-sm tracking-[0.25em] text-primary">
                {step.id}
              </span>
              <h3 className="mt-4 text-2xl font-light tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
