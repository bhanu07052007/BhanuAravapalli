import { navigation } from '../content'
import { scrollToSection, type NavId } from './Navigation'

type SectionNavProps = {
  current: NavId
  dark?: boolean
  className?: string
}

export default function SectionNav({ current, dark = false, className = '' }: SectionNavProps) {
  const index = navigation.findIndex(item => item.id === current)
  if (index === -1) return null

  const prev = index > 0 ? navigation[index - 1] : null
  const next = index < navigation.length - 1 ? navigation[index + 1] : null

  const borderClass = dark ? 'border-night-text/15' : 'border-line'
  const buttonBase = dark
    ? 'border-night-text/20 bg-night/40 text-night-text hover:border-periwinkle hover:bg-night-text/5 focus-visible:outline-periwinkle'
    : 'border-line bg-surface/80 text-ink hover:border-cobalt hover:bg-surface focus-visible:outline-cobalt'
  const metaText = dark ? 'text-night-text/60' : 'text-subtle'
  const accentText = dark ? 'text-periwinkle' : 'text-cobalt'

  return (
    <nav
      aria-label="Adjacent sections"
      className={`border-t pt-6 sm:pt-7 ${borderClass} ${className}`}
    >
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4">
        {/* Previous Section (Left) */}
        {prev ? (
          <a
            href={`#${prev.id}`}
            onClick={e => {
              e.preventDefault()
              scrollToSection(prev.id)
            }}
            className={`group flex min-h-[52px] items-center justify-start gap-3 rounded-[6px] border px-3.5 py-2.5 text-left transition-all duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 sm:justify-self-start sm:min-w-[200px] sm:max-w-[300px] ${buttonBase}`}
          >
            <span
              aria-hidden="true"
              className={`shrink-0 font-mono text-[0.9375rem] leading-none transition-transform duration-250 group-hover:-translate-x-1 ${accentText}`}
            >
              ←
            </span>
            <span className="min-w-0">
              <span className={`block font-mono text-[0.6875rem] leading-none tracking-[0.1em] uppercase ${metaText}`}>
                Previous Section
              </span>
              <span className="mt-1.5 flex items-baseline gap-1.5 font-display text-[0.8125rem] leading-tight font-semibold tracking-[0.02em] uppercase">
                <span className={`font-mono text-[0.6875rem] font-normal tabular-nums ${accentText}`}>{prev.index}</span>
                <span className="truncate">{prev.label}</span>
              </span>
            </span>
          </a>
        ) : (
          <div className="hidden sm:block" aria-hidden="true" />
        )}

        {/* Next Section (Right) */}
        {next ? (
          <a
            href={`#${next.id}`}
            onClick={e => {
              e.preventDefault()
              scrollToSection(next.id)
            }}
            className={`group flex min-h-[52px] items-center justify-between gap-3 rounded-[6px] border px-3.5 py-2.5 text-right transition-all duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 sm:justify-end sm:justify-self-end sm:min-w-[200px] sm:max-w-[300px] ${buttonBase}`}
          >
            <span className="min-w-0 flex-1 text-left sm:flex-none sm:text-right">
              <span className={`block font-mono text-[0.6875rem] leading-none tracking-[0.1em] uppercase ${metaText}`}>
                Next Section
              </span>
              <span className="mt-1.5 flex items-baseline gap-1.5 font-display text-[0.8125rem] leading-tight font-semibold tracking-[0.02em] uppercase sm:justify-end">
                <span className="truncate">{next.label}</span>
                <span className={`font-mono text-[0.6875rem] font-normal tabular-nums ${accentText}`}>{next.index}</span>
              </span>
            </span>
            <span
              aria-hidden="true"
              className={`shrink-0 font-mono text-[0.9375rem] leading-none transition-transform duration-250 group-hover:translate-x-1 ${accentText}`}
            >
              →
            </span>
          </a>
        ) : (
          <div className="hidden sm:block" aria-hidden="true" />
        )}
      </div>
    </nav>
  )
}
