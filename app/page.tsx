import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Stories } from '@/components/stories'
import { Process } from '@/components/process'
import { Founder } from '@/components/founder'
import { BrandExperience } from '@/components/brand-experience'
import { FinalCta, SiteFooter } from '@/components/final-cta'

export default function Page() {
  return (
    <main className="relative min-h-screen bg-background">
  <SiteNav />
  <Hero />
<Stories />
 <Process />
<Founder />
<BrandExperience />
<FinalCta />
 <SiteFooter />
  {/*
  */}
</main>
  )
}
