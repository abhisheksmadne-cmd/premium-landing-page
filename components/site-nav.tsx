'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const links = [
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Founder', href: '/#founder' },
  { label: 'Investment', href: '/investment' },
  { label: 'Contact', href: '/#contact' },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-border bg-background/80 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
       <Link
  href="/"
  className="text-sm font-semibold tracking-[0.28em] text-foreground"
>
  FIRST EMBERS

  <span className="block text-[10px] font-normal tracking-[0.35em] text-muted-foreground/70">
    STORIES PEOPLE REMEMBER
  </span>
</Link>
        <ul className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="group relative text-sm tracking-wide text-muted-foreground transition-colors duration-300 hover:text-foreground"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden border border-border px-5 py-2 text-xs tracking-[0.2em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary md:inline-block"
        >
          LET'S TALK
        </a>
      </nav>
    </header>
  )
}
