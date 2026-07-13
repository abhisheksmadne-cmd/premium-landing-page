const brands = [
  { name: 'Maharashtra Times', logo: '/logos/maharashtra-times.png' },
  { name: 'NSDL', logo: '/logos/nsdl.png' },
  { name: 'realme', logo: '/logos/realme.png' },
  { name: 'Shriram Finance', logo: '/logos/shriram-finance.png' },
  { name: 'vivo', logo: '/logos/vivo.png' },
  { name: 'Angel One', logo: '/logos/angelone.png' },
  { name: 'NoBroker', logo: '/logos/nobroker.png' },
  { name: 'Spinny', logo: '/logos/spinny.png', scale: 'scale-150' },
  { name: 'Lenskart', logo: '/logos/lenskart.png' },
  { name: 'Policybazaar', logo: '/logos/policybazaar.png' },
  { name: 'CashKaro', logo: '/logos/cashkaro.png' },
  { name: 'RiteBite', logo: '/logos/ritebite.png' },
]

export function BrandExperience() {
  return (
    <section
  id="founder-experience"
  className="relative border-t border-border py-32 lg:py-40"
>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <span className="text-lg md:text-xl font-medium tracking-[0.2em] text-primary">
  FOUNDER'S EXPERIENCE
</span>

<h2 className="mt-6 text-balance text-4xl font-light leading-tight tracking-tight text-foreground md:text-5xl">
  Experience across leading brands.
</h2>

<p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
  Before founding First Embers, I contributed to productions,
  campaigns and branded content for some of India's leading
  companies through previous professional roles and collaborations.
  That experience now informs every project we create.
</p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
          {brands.map((brand) => (
  <div
  key={brand.name}
  className="flex h-52 items-center justify-center bg-background p-6 transition-all duration-300 hover:bg-card"
>
 <img
  src={brand.logo}
  alt={brand.name}
  className={`max-w-[85%] max-h-28 object-contain grayscale brightness-90 opacity-75 transition-all duration-500 hover:grayscale-0 hover:brightness-100 hover:opacity-100 hover:scale-105 ${brand.scale ?? ''}`}
/>
  </div>
))}
        </div>

        <p className="mx-auto mt-12 max-w-4xl text-center text-sm leading-relaxed text-muted-foreground">
  Brand experience represents projects and campaigns contributed to by the founder through previous professional roles and collaborations.
</p>
      </div>
    </section>
  )
}
