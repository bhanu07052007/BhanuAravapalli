import { useCallback, useEffect, useState } from 'react'
import { navigation } from '../content'

export type NavId = (typeof navigation)[number]['id']

// Map every portfolio section ID to its parent five-index navigation group.
export const sectionToNav: Record<string, NavId> = {
  home: 'home',
  about: 'about',
  education: 'about',
  'expertise-projects': 'expertise-projects',
  skills: 'expertise-projects',
  projects: 'expertise-projects',
  experience: 'experience',
  resume: 'contact',
  contact: 'contact',
}

export function scrollToSection(id: NavId) {
  const target = document.getElementById(id)
  if (target) {
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }
}

export default function Navigation({ active }: { active: NavId }) {
  const [onDark, setOnDark] = useState(false)

  const handleNavigate = useCallback((id: NavId) => {
    scrollToSection(id)
  }, [])

  // Detect when the right-side navigation overlaps the dark Contact/Footer band.
  useEffect(() => {
    const update = () => {
      const contactEl = document.getElementById('contact')
      if (!contactEl) {
        setOnDark(false)
        return
      }
      const rect = contactEl.getBoundingClientRect()
      const probeY = window.innerWidth >= 768 ? 140 : 44
      setOnDark(rect.top <= probeY)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <>
      {/* ---------- Desktop, Laptop & Tablet (768px+): Compact Five-Box Right-Side Navigation ---------- */}
      <nav
        aria-label="Primary sections"
        className="fixed top-5 right-3.5 z-40 hidden md:block lg:top-7 lg:right-5 xl:top-8 xl:right-6"
      >
        <ol className="flex flex-col gap-1.5 lg:gap-2">
          {navigation.map(item => {
            const isActive = item.id === active
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={e => {
                    e.preventDefault()
                    handleNavigate(item.id)
                  }}
                  className={`group flex min-h-[42px] w-[154px] items-center gap-2 rounded-[6px] border px-2.5 py-1.5 backdrop-blur-md transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt lg:min-h-[44px] lg:w-[184px] lg:px-3 lg:py-2 ${
                    isActive
                      ? onDark
                        ? 'border-periwinkle bg-periwinkle text-ink shadow-sm'
                        : 'border-cobalt bg-cobalt text-white shadow-sm'
                      : onDark
                        ? 'border-night-text/20 bg-night/85 text-night-text/85 hover:-translate-x-0.5 hover:border-periwinkle hover:text-periwinkle'
                        : 'border-line bg-surface/92 text-ink/85 hover:-translate-x-0.5 hover:border-cobalt hover:bg-surface hover:text-cobalt'
                  }`}
                >
                  <span
                    className={`shrink-0 font-mono text-[0.6875rem] leading-none font-medium tracking-[0.04em] tabular-nums transition-colors duration-250 ${
                      isActive
                        ? onDark
                          ? 'text-ink/80'
                          : 'text-white/85'
                        : onDark
                          ? 'text-periwinkle'
                          : 'text-cobalt'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-3 w-px shrink-0 transition-colors duration-250 ${
                      isActive
                        ? onDark
                          ? 'bg-ink/25'
                          : 'bg-white/30'
                        : onDark
                          ? 'bg-night-text/20'
                          : 'bg-line'
                    }`}
                  />
                  <span className="min-w-0 font-display text-[0.6875rem] leading-[1.2] font-semibold tracking-[0.02em] uppercase lg:text-[0.71875rem]">
                    {item.label}
                  </span>
                </a>
              </li>
            )
          })}
        </ol>
      </nav>

      {/* ---------- Mobile (320px–767px): Compact Scrollable Row of All Five Named Boxes ---------- */}
      <nav
        aria-label="Primary sections"
        className={`fixed inset-x-0 top-0 z-40 border-b pt-[env(safe-area-inset-top)] backdrop-blur-md transition-colors duration-300 md:hidden ${
          onDark
            ? 'border-night-text/15 bg-night/92 text-night-text'
            : 'border-line bg-canvas/94 text-ink'
        }`}
      >
        <ol className="flex items-center gap-1.5 overflow-x-auto px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {navigation.map(item => {
            const isActive = item.id === active
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={e => {
                    e.preventDefault()
                    handleNavigate(item.id)
                  }}
                  className={`flex min-h-[38px] items-center gap-1.5 rounded-[6px] border px-2.5 py-1.5 whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt ${
                    isActive
                      ? onDark
                        ? 'border-periwinkle bg-periwinkle text-ink'
                        : 'border-cobalt bg-cobalt text-white'
                      : onDark
                        ? 'border-night-text/20 bg-night/80 text-night-text/85'
                        : 'border-line bg-surface text-ink/85'
                  }`}
                >
                  <span
                    className={`font-mono text-[0.6875rem] leading-none font-medium tabular-nums ${
                      isActive
                        ? onDark
                          ? 'text-ink/80'
                          : 'text-white/85'
                        : onDark
                          ? 'text-periwinkle'
                          : 'text-cobalt'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span className="font-display text-[0.6875rem] leading-none font-semibold tracking-[0.02em] uppercase">
                    {item.label}
                  </span>
                </a>
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
