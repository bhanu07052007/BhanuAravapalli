import { createContext, useContext, useState, type HTMLAttributeReferrerPolicy, type ReactNode } from 'react'

export type IconName =
  | 'arrowUpRight' | 'arrowRight' | 'arrowDown' | 'arrowUp' | 'download' | 'expand' | 'menu' | 'close'
  | 'plus' | 'edit' | 'mail' | 'phone' | 'github' | 'linkedin' | 'monitor' | 'server' | 'database' | 'spark'
  | 'tool' | 'school' | 'check' | 'image' | 'home' | 'user' | 'layers' | 'grid' | 'route' | 'file' | 'chevronUp'
  | 'award' | 'more'

const paths: Record<IconName, ReactNode> = {
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  arrowRight: <path d="M5 12h14m-6-6 6 6-6 6" />,
  arrowDown: <path d="M12 5v14m-6-6 6 6 6-6" />,
  arrowUp: <path d="M12 19V5m-6 6 6-6 6 6" />,
  download: <path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19h14" />,
  expand: <path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5" />,
  menu: <path d="M4 9h16M4 15h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  edit: <path d="M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />,
  github: <path d="M9 19c-4 1.3-4-2-6-2.5m12 5.5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10.5V17M8 7v.01M12 17v-6.5M12 13.5c0-3.5 5-3.5 5 0V17" /></>,
  monitor: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  server: <><rect x="3" y="4" width="18" height="7" rx="1.5" /><rect x="3" y="13" width="18" height="7" rx="1.5" /><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6" /></>,
  database: <><ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" /><path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" /></>,
  spark: <path d="M12 3c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8Z" />,
  tool: <path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5L16 12l-3-1-1-3 2.5-2.5Z" />,
  school: <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5c3 3 9 3 12 0v-5m4-2v6" />,
  check: <path d="m5 12 4.5 4.5L19 7" />,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9.5" r="1.5" /><path d="m4 17 5-4.5 3.5 3 3-3L20 17" /></>,
  home: <path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4v-9.5Z" />,
  user: <><circle cx="12" cy="8.5" r="3.75" /><path d="M4.75 20c.9-3.6 3.7-5.5 7.25-5.5s6.35 1.9 7.25 5.5" /></>,
  layers: <path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8 12 3.5Zm-8.5 8.5 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5" />,
  grid: <><rect x="3.5" y="3.5" width="7" height="9" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="5" rx="1.5" /><rect x="13.5" y="11.5" width="7" height="9" rx="1.5" /><rect x="3.5" y="15.5" width="7" height="5" rx="1.5" /></>,
  route: <><circle cx="6" cy="18" r="2.25" /><circle cx="18" cy="6" r="2.25" /><path d="M8.25 18H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.75" /></>,
  file: <><path d="M6 3h8.5L19 7.5V21H6V3Z" /><path d="M14 3v5h5M9 12.5h7M9 16.5h5" /></>,
  chevronUp: <path d="m6 15 6-6 6 6" />,
  award: <><circle cx="12" cy="9" r="5.5" /><path d="M8.6 13.4 7.25 21 12 18.5l4.75 2.5-1.35-7.6" /></>,
  more: <><circle cx="5.5" cy="12" r="1.25" /><circle cx="12" cy="12" r="1.25" /><circle cx="18.5" cy="12" r="1.25" /></>,
}

export function Icon({ name, size = 18, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {paths[name]}
    </svg>
  )
}

/** True for empty values and unfilled tokens such as "[PASTE_GITHUB_LINK_HERE]". */
export const isPlaceholder = (value?: string) => !value?.trim() || /^\s*\[[^\]]*\]\s*$/.test(value)

function getImageCandidates(src: string): string[] {
  const trimmed = src.trim()
  if (!trimmed) return []
  const candidates = [trimmed]
  try {
    const url = new URL(trimmed)
    // Google Drive thumbnail URLs redirect to lh3.googleusercontent.com; keep a direct fallback on error.
    if (url.hostname === 'drive.google.com' && url.pathname === '/thumbnail') {
      const id = url.searchParams.get('id')
      if (id) {
        const size = url.searchParams.get('sz') || 'w1000'
        candidates.push(`https://lh3.googleusercontent.com/d/${id}=${size}`)
      }
    }
  } catch {
    // Relative or non-URL paths (e.g. /images/file.jpg) stay as-is.
  }
  return candidates
}

const resolveUrl = (url: string) => (url.includes('@') && !url.includes(':') ? `mailto:${url}` : url)

export const NoticeContext = createContext<(message: string) => void>(() => {})

export function ActionLink({ url, className, children, download = false }: { url: string; className: string; children: ReactNode; download?: boolean | string }) {
  const notify = useContext(NoticeContext)
  if (isPlaceholder(url)) {
    return <button type="button" className={className} onClick={() => notify("This link hasn't been added yet.")}>{children}</button>
  }
  const href = resolveUrl(url)
  const external = /^https?:/.test(href)
  return (
    <a href={href} className={className} download={download || undefined} target={external && !download ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
      {children}
    </a>
  )
}

/** Renders real content, or a clearly marked editable slot while the value is still a placeholder. */
export function Slot({ value, dark = false, icon = 'edit' }: { value: string; dark?: boolean; icon?: IconName }) {
  if (!isPlaceholder(value)) return <>{value}</>
  const label = value.replace(/^\s*\[\s*|\s*\]\s*$/g, '') || 'ADD_CONTENT'
  return (
    <span className={`inline-flex max-w-full items-center gap-1.5 rounded-sm border border-dashed px-2 py-1 align-middle font-mono text-micro font-medium [overflow-wrap:anywhere] ${dark ? 'border-periwinkle/50 bg-night text-periwinkle' : 'border-cobalt/45 bg-surface text-cobalt'}`}>
      <Icon name={icon} size={12} />
      {label}
    </span>
  )
}

export function Media({
  src,
  alt,
  label,
  className = '',
  imgClassName = '',
  fit = 'cover',
  loading = 'lazy',
  referrerPolicy = 'no-referrer',
  children,
  dark = false,
}: {
  src: string
  alt: string
  label: string
  className?: string
  imgClassName?: string
  fit?: 'cover' | 'contain'
  loading?: 'eager' | 'lazy'
  referrerPolicy?: HTMLAttributeReferrerPolicy
  children: ReactNode
  dark?: boolean
}) {
  const [attemptState, setAttemptState] = useState<{ src: string; index: number }>({ src, index: 0 })
  const candidates = isPlaceholder(src) ? [] : getImageCandidates(src)
  const attemptIndex = attemptState.src === src ? attemptState.index : 0
  const activeSrc = candidates[attemptIndex]
  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover'

  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={alt}
          loading={loading}
          referrerPolicy={referrerPolicy}
          onError={() => setAttemptState({ src, index: attemptIndex + 1 })}
          className={`absolute inset-0 size-full ${fitClass} transition-transform duration-700 ease-out group-hover:scale-[1.02] ${imgClassName}`}
        />
      ) : (
        <>
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.02]">{children}</div>
          <div className="absolute right-3 bottom-3 left-3 z-10"><Slot value={label} dark={dark} icon="image" /></div>
        </>
      )}
    </div>
  )
}
