'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const navigation = [
  { href: '#projects', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Expertise' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
]

export function Header({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header className="portfolio-intro sticky top-0 z-50 bg-background text-foreground shadow-[0_1px_var(--border)]">
      <nav
        aria-label="Main"
        className="mx-auto flex min-h-(--header-height) max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
        }}
        onKeyDown={(event) => {
          if (isOpen && event.key === 'Escape') {
            setIsOpen(false)
            toggle.current?.focus()
          }
        }}
      >
        <Link
          href="/"
          prefetch={false}
          className="inline-flex min-h-11 items-center text-xl font-bold tracking-tight"
          onNavigate={(event) => {
            setIsOpen(false)
            if (window.location.pathname !== '/') return

            // A same-page navigation can keep the initial hash or scroll position.
            event.preventDefault()
            if (window.location.search || window.location.hash) {
              window.history.pushState(null, '', '/')
            }
            window.scrollTo(0, 0)
          }}
        >
          nelfatimi.dev
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          aria-controls="main-links"
          onClick={() => setIsOpen(!isOpen)}
          className="ml-auto grid size-11 place-items-center rounded-lg hover:bg-secondary md:hidden"
        >
          {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <ul
          id="main-links"
          className={`${isOpen ? 'flex' : 'hidden'}
            absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] flex-col overflow-y-auto
            border-b border-border bg-background px-4 py-3 shadow-lg sm:px-6
            md:static md:ml-auto md:flex md:max-h-none md:flex-row md:gap-5 md:overflow-visible
            md:border-0 md:p-0 md:shadow-none lg:gap-8`}
        >
          {navigation.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={`flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline md:text-[0.9375rem]
                  ${href === '#projects' ? 'font-bold text-primary' : 'font-medium'}`}
                onClick={() => setIsOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        {children}
      </nav>
    </header>
  )
}
