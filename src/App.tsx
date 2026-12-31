import { useCallback, useContext, useEffect, useId, useRef, useState, type ChangeEvent, type ComponentType, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { CertificateArt, DashboardArt, GraphArt, HardwareArt, MatrixArt, ScoreboardArt, SensorArt, SketchArt, TerminalArt } from './components/art'
import Navigation, { sectionToNav, type NavId } from './components/Navigation'
import SectionNav from './components/SectionNav'
import { ActionLink, Icon, Media, NoticeContext, Slot, isPlaceholder, type IconName } from './components/ui'
import { about, certifications, contact, education, hero, journey, navigation, profile, projects, skills, type Certification, type Project, type SkillGroup } from './content'

// Shared tokens (colours, type scale, radii, shadows, buttons, labels) are defined in src/index.css.
const pad = (n: number) => String(n).padStart(2, '0')
const slug = (text: string) => text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function Serif({ children, className = 'text-cobalt' }: { children: ReactNode; className?: string }) {
  return <em className={`font-serif font-normal tracking-[-.02em] italic ${className}`}>{children}</em>
}

function SectionHead({ index, label, children, aside }: { index?: string; label: string; children: ReactNode; aside?: string }) {
  return (
    <div data-reveal className="grid gap-5 border-t border-ink pt-5 lg:grid-cols-12 lg:gap-6">
      <p className="label flex items-center gap-2 text-subtle lg:col-span-3">{index && <span className="text-cobalt">({index})</span>}{label}</p>
      <div className="lg:col-span-9">
        <h2 className="max-w-[20ch] font-display text-h2 font-bold text-balance">{children}</h2>
        {aside && <p className="mt-5 max-w-[58ch] text-body text-subtle">{aside}</p>}
      </div>
    </div>
  )
}

/* ---------- Hero ---------- */

function GridLines() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="page-wrap grid h-full grid-cols-4 gap-x-6 md:grid-cols-12">
        {Array.from({ length: 12 }, (_, i) => <span key={i} className={`border-l border-ink/[.05] ${i === 3 ? 'border-r md:border-r-0' : ''} ${i === 11 ? 'border-r' : ''} ${i >= 4 ? 'hidden md:block' : ''}`} />)}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" tabIndex={-1} className="relative overflow-hidden pt-20 pb-10 md:pt-10 md:pb-12 lg:pt-12 lg:pb-16">
      <GridLines />
      <div className="page-wrap relative">
        <div className="label flex flex-wrap items-center justify-between gap-4 text-subtle">
          <p className="flex items-center gap-2"><span className="text-cobalt">(01)</span>Home</p>
          {profile.availability && (
            <span className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-ink">
              <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-cobalt opacity-50" /><span className="relative size-2 rounded-full bg-cobalt" /></span>
              {profile.availability}
            </span>
          )}
        </div>

        <div className="mt-7 grid items-center gap-8 border-t border-ink pt-7 lg:grid-cols-12 lg:gap-8 lg:mt-8 lg:pt-8">
          <div className="lg:col-span-8">
            <h1 className="font-display text-display font-bold tracking-[-0.04em] text-ink">
              {profile.firstName} {profile.lastName}<span className="text-cobalt">.</span>
            </h1>
            <p className="mt-3 font-display text-lead font-semibold text-cobalt">
              {profile.tagline.split(' | ').map((part, i, arr) => (
                <span key={part}>
                  {part}
                  {i < arr.length - 1 && <span aria-hidden="true" className="text-ink/35"> | </span>}
                </span>
              ))}
            </p>
            <div className="mt-5 max-w-[56ch] space-y-3 text-body text-subtle">
              {hero.description.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-primary group">
                Explore Projects <Icon name="arrowDown" size={15} className="transition-transform group-hover:translate-y-0.5" />
              </a>
              <ActionLink url={profile.resumePdf} download="Bhanu_Aravapalli_Resume.pdf" className="btn btn-ghost">
                Download Resume <Icon name="download" size={15} />
              </ActionLink>
              <a href="#contact" className="btn btn-accent-outline">
                Contact Me <Icon name="mail" size={15} />
              </a>
            </div>

            <ul aria-label="Focus areas" className="mt-7 flex flex-wrap gap-2">
              {hero.labels.map((label, i) => (
                <li key={label} className="label inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-ink/85">
                  <span className="text-cobalt">{pad(i + 1)}</span>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="max-w-[340px] lg:col-span-4 lg:w-full lg:justify-self-end">
            <div className="relative isolate aspect-[4/3] overflow-hidden rounded-md bg-lavender lg:aspect-[4/5]">
              {!isPlaceholder(profile.heroPhoto) && (
                <img
                  src={profile.heroPhoto}
                  alt="Portrait of Bhanu Aravapalli"
                  width={1080}
                  height={1217}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="absolute inset-0 size-full object-cover object-[50%_18%]"
                />
              )}
            </div>
          </div>
        </div>

        <SectionNav current="home" className="mt-10" />
      </div>
    </section>
  )
}

/* ---------- About ---------- */

function PillarDiagram({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="about-diagram size-12 shrink-0 sm:size-14"
    >
      {index === 0 && (
        <>
          <rect className="about-layer about-layer-base" x="8" y="35" width="40" height="12" rx="2" />
          <rect className="about-layer about-layer-mid" x="14" y="21" width="28" height="11" rx="2" />
          <rect className="about-layer about-layer-top" x="20" y="8" width="16" height="10" rx="2" />
        </>
      )}
      {index === 1 && (
        <>
          <path d="M28 16v24M25 15 13 40M31 15l12 25" strokeOpacity="0.5" className="about-edge" />
          <circle cx="28" cy="11" r="5" fill="currentColor" fillOpacity="0.14" className="about-node about-node-core" />
          <circle cx="12" cy="44" r="4" className="about-node" />
          <circle cx="28" cy="44" r="4" className="about-node" />
          <circle cx="44" cy="44" r="4" className="about-node" />
        </>
      )}
      {index === 2 && (
        <g transform="rotate(-24 28 28)">
          <ellipse cx="28" cy="28" rx="20.5" ry="8.5" strokeOpacity="0.65" />
          <circle cx="28" cy="28" r="6" fill="currentColor" fillOpacity="0.14" className="about-node about-node-core" />
          <circle cx="48.5" cy="28" r="5.5" fill="currentColor" stroke="none" opacity="0.18" className="about-orbit-halo" />
          <circle cx="48.5" cy="28" r="3" fill="currentColor" stroke="none" />
        </g>
      )}
    </svg>
  )
}

function IntroStatement({ text }: { text: string }) {
  const accentPhrase = 'beneath the surface'
  const idx = text.indexOf(accentPhrase)
  if (idx === -1) return <>{text}</>
  const before = text.slice(0, idx)
  const rest = text.slice(idx + accentPhrase.length)
  // Keep trailing punctuation attached to the inline-block span so it never orphans onto a new line.
  const punctMatch = rest.match(/^([.,;:!?]+)/)
  const trailingPunct = punctMatch ? punctMatch[1] : ''
  const after = rest.slice(trailingPunct.length)
  return (
    <>
      {before}
      <span className="whitespace-nowrap">
        <span className="about-accent-phrase font-serif font-normal tracking-[-0.015em] text-cobalt italic">
          {accentPhrase}
        </span>
        {trailingPunct}
      </span>
      {after}
    </>
  )
}

const pillarMeta = ['Idea → Product', 'Systems → Clarity', 'Research → Practice']

function About() {
  return (
    <section id="about" tabIndex={-1} className="section-y">
      <div className="page-wrap">
        <SectionHead index="02" label="About">Engineering Ideas <Serif>Into</Serif> Reality.</SectionHead>

        {/* Full-width editorial manifesto without a side visual column */}
        <div data-reveal className="about-manifesto mt-10 lg:mt-11">
          <div className="relative pl-5 sm:pl-8 lg:pl-10">
            <span
              aria-hidden="true"
              className="about-rule absolute inset-y-1 left-0 w-[2.5px] rounded-full bg-gradient-to-b from-cobalt via-cobalt to-periwinkle"
            />
            <span
              aria-hidden="true"
              className="mb-2.5 block font-serif text-[3rem] leading-[0.45] text-periwinkle select-none sm:text-[3.5rem]"
            >
              “
            </span>
            <p className="max-w-[46ch] font-display text-[clamp(1.375rem,1.02rem+1.3vw,2.125rem)] leading-[1.3] font-medium tracking-[-0.025em] text-ink text-balance">
              <IntroStatement text={about.intro} />
            </p>
          </div>

          <div className="mt-8 grid gap-5 border-t border-line pt-6 lg:mt-9 lg:grid-cols-12 lg:items-start lg:gap-6">
            <p className="label flex items-center gap-2.5 text-subtle lg:col-span-3 lg:pt-1">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-cobalt" />
              In practice
            </p>
            <p className="max-w-[54ch] text-body text-subtle lg:col-span-6">{about.supporting}</p>
            <div className="border-t border-line pt-4 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <p className="label text-subtle">Focus</p>
              <p className="mt-1.5 font-display text-body-sm leading-snug font-semibold text-ink">
                Interfaces, Architecture &amp; Intelligent Systems
              </p>
            </div>
          </div>
        </div>

        {/* Three principles organized across the full horizontal canvas */}
        <div className="mt-11 lg:mt-12">
          <div data-reveal className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
            <p className="label flex items-center gap-2 text-subtle">
              <span className="text-cobalt">03</span>
              <span>Core Principles</span>
            </p>
            <p className="label text-subtle">Build → Understand → Explore</p>
          </div>

          <ol data-reveal className="about-pillars mt-5 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-5">
            {about.pillars.map((pillar, i) => {
              const barColor =
                i === 0 ? 'bg-ink group-hover:bg-cobalt' : i === 1 ? 'bg-cobalt' : 'bg-periwinkle group-hover:bg-cobalt'
              const cardSurface =
                i === 1
                  ? 'border-cobalt/20 bg-gradient-to-b from-lavender/55 via-surface to-surface hover:border-cobalt/50'
                  : 'border-line bg-surface hover:border-cobalt/40'

              return (
                <li
                  key={pillar.word}
                  style={{ '--pillar-index': i } as CSSProperties}
                  className={`about-pillar group relative flex flex-col overflow-hidden rounded-md border p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-float sm:grid sm:grid-cols-[9.5rem_1fr] sm:items-center sm:gap-8 sm:p-6 lg:flex lg:flex-col lg:items-stretch lg:gap-0 lg:p-5 xl:p-6 ${cardSurface}`}
                >
                  <span
                    aria-hidden="true"
                    className={`about-pillar-bar absolute inset-x-0 top-0 h-[3px] origin-left transition-colors duration-300 ${barColor}`}
                  />

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-start sm:justify-between sm:self-stretch sm:border-r sm:border-line/80 sm:pr-6 lg:flex-row lg:items-start lg:border-r-0 lg:pr-0">
                    <span
                      aria-hidden="true"
                      className="font-display text-[2.25rem] leading-none font-bold tracking-[-0.04em] text-transparent transition-all duration-300 [-webkit-text-stroke:1.25px_var(--color-periwinkle)] group-hover:[-webkit-text-stroke-color:var(--color-cobalt)] sm:text-[2.75rem] lg:text-[2.25rem] xl:text-[2.625rem]"
                    >
                      {pad(i + 1)}
                    </span>
                    <span className="text-cobalt">
                      <PillarDiagram index={i} />
                    </span>
                  </div>

                  <div className="mt-6 flex flex-1 flex-col sm:mt-0 lg:mt-6">
                    <div className="flex-1">
                      <p className="label text-cobalt">Principle {pad(i + 1)}</p>
                      <h3 className="mt-1.5 font-display text-[1.5rem] leading-[1.1] font-bold tracking-[-0.025em] text-ink uppercase transition-colors duration-300 group-hover:text-cobalt sm:text-[1.625rem] lg:text-[1.3125rem] xl:text-[1.6875rem] 2xl:text-[1.875rem]">
                        {pillar.word}
                      </h3>
                      <p className="mt-3 max-w-[38ch] text-body-sm leading-[1.6] text-subtle lg:max-w-none">
                        {pillar.text}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-line/90 pt-3.5">
                      <span className="font-mono text-micro font-medium tracking-[0.06em] text-subtle uppercase">
                        {pillarMeta[i]}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px w-6 bg-cobalt/40 transition-all duration-300 group-hover:w-10 group-hover:bg-cobalt"
                      />
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------- Skills ---------- */

function LayerCard({ group, icon, className = '', tinted = false, columns = false }: { group: SkillGroup; icon: IconName; className?: string; tinted?: boolean; columns?: boolean }) {
  return (
    <article className={`group flex flex-col rounded-md border p-6 transition-colors duration-300 lg:p-7 ${tinted ? 'border-transparent bg-lavender' : 'border-line bg-canvas hover:border-cobalt/40'} ${className}`}>
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="label text-cobalt">Layer — {group.layer}</p>
          <h3 className="mt-2 font-display text-h4 font-semibold">{group.title}</h3>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface text-cobalt transition-colors duration-300 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white"><Icon name={icon} size={19} /></span>
      </header>
      <ul className={`mt-6 ${columns ? 'sm:grid sm:grid-cols-2 sm:gap-x-8' : ''}`}>
        {group.items.map((item, i) => (
          <li key={item} className="group/item flex items-center gap-3 border-t border-ink/10 py-3 text-body-sm font-medium transition-colors duration-200 hover:text-cobalt">
            <span className="font-mono text-micro text-subtle">{pad(i + 1)}</span>
            <span className="flex-1">{item}</span>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-cobalt opacity-0 transition-opacity group-hover/item:opacity-100" />
          </li>
        ))}
      </ul>
    </article>
  )
}

function Connector({ label }: { label: string }) {
  return (
    <div aria-hidden="true" className="flex h-12 items-stretch justify-center xl:h-auto xl:items-center">
      <div className="relative flex w-px items-center justify-center bg-cobalt/35 xl:h-px xl:w-full">
        <span className="absolute rounded-full border border-cobalt/30 bg-surface px-2.5 py-1 font-mono text-micro whitespace-nowrap text-cobalt uppercase">{label}</span>
        <span className="absolute -bottom-0.5 left-1/2 size-2 -translate-x-1/2 rotate-45 border-r border-b border-cobalt/60 xl:top-1/2 xl:right-0.5 xl:bottom-auto xl:left-auto xl:translate-x-0 xl:-translate-y-1/2 xl:-rotate-45" />
      </div>
    </div>
  )
}

function Skills() {
  const foundation = skills.programming
  return (
    <section id="skills" tabIndex={-1} className="section-y border-y border-line bg-surface">
      <div className="page-wrap">
        <SectionHead index="03" label="Technical Skills" aside="Organised the way an application is put together: from the interface to the data, with intelligence, tooling, and fundamentals alongside.">
          The Technologies I <Serif>Work</Serif> With.
        </SectionHead>
        <div data-reveal className="mt-12 lg:mt-16">
          <div className="label mb-4 flex justify-between gap-4 text-subtle"><span>Fig. 03 — Application stack</span><span className="hidden sm:inline">Client → Server → Data</span></div>
          <div className="grid xl:grid-cols-[1fr_76px_1.15fr_76px_1fr] xl:gap-0">
            <LayerCard group={skills.frontend} icon="monitor" />
            <Connector label="REST" />
            <LayerCard group={skills.backend} icon="server" />
            <Connector label="ODM · SQL" />
            <LayerCard group={skills.databases} icon="database" />
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-12">
            <LayerCard group={skills.ai} icon="spark" tinted columns className="md:col-span-7" />
            <LayerCard group={skills.tools} icon="tool" className="md:col-span-5" />
          </div>
          <div className="mt-3 grid gap-8 rounded-lg bg-night p-6 text-night-text md:p-8 lg:grid-cols-12 lg:items-end lg:p-10">
            <div className="lg:col-span-4">
              <p className="label text-periwinkle">Layer — {foundation.layer}</p>
              <h3 className="mt-2 font-display text-h4 font-semibold">{foundation.title}</h3>
              <p className="mt-3 max-w-[30ch] text-body-sm text-night-text/70">The languages underneath every layer above.</p>
            </div>
            <ul className="flex flex-wrap items-baseline gap-x-4 gap-y-2 lg:col-span-8 lg:justify-end">
              {foundation.items.map((language, i) => (
                <li key={language} className="flex items-baseline gap-4 font-display text-numeral font-bold">
                  <span className="transition-colors duration-300 hover:text-periwinkle">{language}</span>
                  {i < foundation.items.length - 1 && <span aria-hidden="true" className="font-serif font-normal text-periwinkle/70 italic">/</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Projects ---------- */

const linkTypes = {
  github: { label: 'GitHub', icon: 'github' },
  demo: { label: 'Live Demo', icon: 'arrowUpRight' },
  project: { label: 'Project Link', icon: 'arrowUpRight' },
} as const satisfies Record<keyof Project['links'], { label: string; icon: IconName }>

function ProjectInfo({ project, index, dark = false }: { project: Project; index: number; dark?: boolean }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const pill = `chip-link ${dark ? 'chip-link-dark' : ''}`
  const body = dark ? 'text-night-text/75' : 'text-subtle'
  const label = `label ${dark ? 'text-night-text/65' : 'text-subtle'}`
  return (
    <div className="flex min-w-0 flex-col">
      <p className={`${label} flex flex-wrap items-center gap-x-2.5 gap-y-2`}>
        <span className={dark ? 'text-periwinkle' : 'text-cobalt'}>P—{pad(index + 1)}</span><span aria-hidden="true">/</span><span>{project.category}</span>
        {project.status && <span className={`rounded-full border px-2 py-0.5 ${project.status === 'Completed' ? 'border-cobalt bg-cobalt text-white' : 'border-dashed border-cobalt text-cobalt'}`}>{project.status}</span>}
      </p>
      <h3 className="mt-4 max-w-[20ch] font-display text-h3 font-bold text-balance">{project.name}</h3>
      <p className={`mt-5 max-w-[46ch] text-body ${body}`}><Slot value={project.description} dark={dark} /></p>
      <div className="mt-6">
        <p className={label}>Built with</p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {project.technologies.map(tech => (
            <li key={tech}>{isPlaceholder(tech) ? <Slot value={tech} dark={dark} /> : <span className={`inline-block rounded-full border px-3 py-1 font-mono text-micro ${dark ? 'border-night-text/20 text-night-text/85' : 'border-line bg-surface text-ink/80'}`}>{tech}</span>}</li>
          ))}
        </ul>
      </div>
      <div className="mt-7 flex flex-wrap gap-2">
        {(Object.keys(linkTypes) as (keyof typeof linkTypes)[]).map(key => {
          const url = project.links[key]
          if (url === undefined) return null
          return <ActionLink key={key} url={url} className={pill}>{linkTypes[key].label}<Icon name={linkTypes[key].icon} size={14} /></ActionLink>
        })}
        {project.caseStudyUrl && !isPlaceholder(project.caseStudyUrl) ? (
          <a href={project.caseStudyUrl} target="_blank" rel="noopener noreferrer" className={pill}>
            Case Study <Icon name="arrowUpRight" size={14} />
          </a>
        ) : (
          <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)} className={`${pill} ${open ? 'chip-link-on' : ''}`}>
            Case Study <Icon name="plus" size={14} className={`transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
          </button>
        )}
      </div>
      {!(project.caseStudyUrl && !isPlaceholder(project.caseStudyUrl)) && (
        <div id={panelId} inert={!open} className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="overflow-hidden">
            <div className={`mt-6 border-t pt-5 ${dark ? 'border-night-text/15' : 'border-line'}`}>
              <p className={label}>Project details</p>
              <p className={`mt-3 max-w-[52ch] text-body-sm ${body}`}><Slot value={project.details} dark={dark} /></p>
              <ActionLink url={project.detailsUrl} className={`mt-3 inline-flex min-h-11 items-center gap-2 font-display text-body-sm font-semibold underline decoration-1 underline-offset-4 transition-colors ${dark ? 'text-periwinkle hover:text-white' : 'text-cobalt hover:text-ink'}`}>
                Read full case study <Icon name="arrowRight" size={15} />
              </ActionLink>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Outline({ n }: { n: number }) {
  return <span aria-hidden="true" className="block font-display text-numeral font-bold text-transparent [-webkit-text-stroke:1.5px_var(--color-periwinkle)]">{pad(n)}</span>
}

function WindowFrame({ title, dark = false, children }: { title: string; dark?: boolean; children: ReactNode }) {
  return (
    <div className={`overflow-hidden rounded-md border shadow-frame ${dark ? 'border-night-text/10 bg-night' : 'border-line bg-surface'}`}>
      <div className={`flex items-center gap-3 border-b px-4 py-3 ${dark ? 'border-night-text/10' : 'border-line'}`}>
        <span aria-hidden="true" className="flex gap-1.5">{[0, 1, 2].map(i => <span key={i} className={`size-2.5 rounded-full ${dark ? 'bg-night-text/20' : 'bg-line'}`} />)}</span>
        <span className={`truncate rounded-full px-3 py-1 font-mono text-micro ${dark ? 'bg-night-text/5 text-night-text/65' : 'bg-canvas text-subtle'}`}>{title}</span>
      </div>
      {children}
    </div>
  )
}

type LayoutProps = { project: Project; index: number }
const image = (project: Project, n: number) => project.images[n] ?? ''
const imageAlt = (project: Project, n: number, fallback: string) => project.imageAlts?.[n] ?? `${project.name} ${fallback}`
const anchor = (index: number) => `project-${pad(index + 1)}`
const articleGrid = 'grid [&>*]:min-w-0'

function FeatureProject({ project, index }: LayoutProps) {
  return (
    <article id={anchor(index)} data-reveal className={`group ${articleGrid} gap-8 xl:grid-cols-12 xl:gap-10`}>
      <div className="xl:col-span-7">
        <WindowFrame title={slug(project.name)}>
          <Media
            src={image(project, 0)}
            alt={imageAlt(project, 0, 'screenshot')}
            label="[ADD_PROJECT_SCREENSHOT]"
            fit="contain"
            className="aspect-[16/10] bg-[#181a20]"
            imgClassName="object-center"
          >
            <DashboardArt />
          </Media>
        </WindowFrame>
      </div>
      <div className="flex flex-col justify-between gap-6 xl:col-span-5"><Outline n={index + 1} /><ProjectInfo project={project} index={index} /></div>
    </article>
  )
}

function SplitProject({ project, index }: LayoutProps) {
  const hasImage = !isPlaceholder(image(project, 0))
  return (
    <article id={anchor(index)} data-reveal className={`group ${articleGrid} gap-8 xl:grid-cols-12 xl:gap-10`}>
      <div className="flex flex-col justify-between gap-6 xl:col-span-5"><Outline n={index + 1} /><ProjectInfo project={project} index={index} /></div>
      <div className="relative order-first xl:order-none xl:col-span-7">
        <WindowFrame title={slug(project.name)} dark>
          <Media
            src={image(project, 0)}
            alt={imageAlt(project, 0, 'screenshot')}
            label="[ADD_PROJECT_SCREENSHOT]"
            fit="contain"
            className="aspect-[16/10] bg-[#fcfcfc]"
            imgClassName="object-top"
            dark
          >
            <ScoreboardArt />
          </Media>
        </WindowFrame>
        {!hasImage && (
          <span aria-hidden="true" className="label absolute top-[3.75rem] right-4 inline-flex items-center gap-2 rounded-full bg-cobalt px-3 py-1.5 text-white"><span className="size-1.5 rounded-full bg-white" />Live</span>
        )}
      </div>
    </article>
  )
}

function GalleryProject({ project, index }: LayoutProps) {
  const realImages = project.images.filter(src => !isPlaceholder(src))
  if (realImages.length === 1) {
    return (
      <article id={anchor(index)} data-reveal className={`group ${articleGrid} gap-8 xl:grid-cols-12 xl:items-center xl:gap-10`}>
        <div className="xl:col-span-7">
          <div className="overflow-hidden rounded-md border border-line bg-[#0d1d43] shadow-frame">
            <Media
              src={image(project, 0)}
              alt={imageAlt(project, 0, 'architecture diagram')}
              label="[ADD_PROJECT_IMAGE]"
              fit="contain"
              className="aspect-[16/9] bg-[#0d1d43]"
              imgClassName="object-center"
              dark
            >
              <HardwareArt />
            </Media>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-6 xl:col-span-5"><Outline n={index + 1} /><ProjectInfo project={project} index={index} /></div>
      </article>
    )
  }
  return (
    <article id={anchor(index)} data-reveal className={`${articleGrid} gap-3 sm:grid-cols-8 xl:grid-cols-12`}>
      <div className="group sm:col-span-5 xl:col-span-4">
        <Media src={image(project, 0)} alt={`${project.name} prototype`} label="[ADD_PROJECT_IMAGE]" className="aspect-[4/5] rounded-md"><HardwareArt /></Media>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:col-span-3 sm:grid-cols-1 sm:grid-rows-2">
        <div className="group"><Media src={image(project, 1)} alt={`${project.name} detail`} label="[ADD_PROJECT_IMAGE_02]" className="aspect-square h-full rounded-md border border-line sm:aspect-auto"><SensorArt /></Media></div>
        <div className="group"><Media src={image(project, 2)} alt={`${project.name} detail`} label="[ADD_PROJECT_IMAGE_03]" className="aspect-square h-full rounded-md sm:aspect-auto"><SketchArt /></Media></div>
      </div>
      <div className="flex flex-col justify-between gap-6 pt-5 sm:col-span-8 xl:col-span-5 xl:pt-0 xl:pl-6"><Outline n={index + 1} /><ProjectInfo project={project} index={index} /></div>
    </article>
  )
}

function TerminalProject({ project, index }: LayoutProps) {
  return (
    <article id={anchor(index)} data-reveal className={`group ${articleGrid} gap-8 overflow-hidden rounded-lg bg-night p-5 text-night-text sm:p-8 xl:grid-cols-12 xl:items-center xl:gap-10 xl:p-10`}>
      <div className="flex flex-col gap-6 xl:col-span-5"><Outline n={index + 1} /><ProjectInfo project={project} index={index} dark /></div>
      <div className="xl:col-span-7">
        <WindowFrame title={`~/${slug(project.name)}`} dark>
          <Media
            src={image(project, 0)}
            alt={imageAlt(project, 0, 'screenshot')}
            label="[ADD_PROJECT_IMAGE]"
            fit="contain"
            className="aspect-[16/10] bg-[#eff4f9]"
            imgClassName="object-center"
            dark
          >
            <TerminalArt />
          </Media>
        </WindowFrame>
      </div>
    </article>
  )
}

function DataProject({ project, index }: LayoutProps) {
  return (
    <article id={anchor(index)} data-reveal className={`${articleGrid} gap-8 xl:grid-cols-12 xl:gap-10`}>
      <div className="grid gap-3 sm:grid-cols-[1.15fr_1fr] xl:col-span-7">
        <figure className="group">
          <Media src={image(project, 0)} alt={`${project.name} visualisation`} label="[ADD_PROJECT_IMAGE]" className="aspect-square rounded-md border border-line"><MatrixArt /></Media>
          <figcaption className="label mt-3 text-subtle">Fig. 05A — Visualisation</figcaption>
        </figure>
        <figure className="group sm:mt-12">
          <Media src={image(project, 1)} alt={`${project.name} visualisation`} label="[ADD_PROJECT_IMAGE_02]" className="aspect-square rounded-md"><GraphArt /></Media>
          <figcaption className="label mt-3 text-subtle">Fig. 05B — Visualisation</figcaption>
        </figure>
      </div>
      <div className="flex flex-col justify-between gap-6 xl:col-span-5"><Outline n={index + 1} /><ProjectInfo project={project} index={index} /></div>
    </article>
  )
}

// Each project position has its own composition; additional projects reuse the sequence.
const layouts: ComponentType<LayoutProps>[] = [FeatureProject, SplitProject, GalleryProject, TerminalProject, DataProject]

function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="section-y">
      <div className="page-wrap">
        <SectionHead label="Projects" aside="Applications, systems, and ideas brought to life through code.">Selected Work <Serif>&</Serif> Experiments.</SectionHead>
        <nav aria-label="Project index" data-reveal className="mt-12 border-t border-line lg:mt-16">
          <ol>
            {projects.map((project, i) => (
              <li key={project.name}>
                <a href={`#${anchor(i)}`} className="group grid min-h-16 grid-cols-[3.5rem_1fr_auto] items-center gap-4 border-b border-line py-4 transition-[background-color,padding] duration-300 hover:bg-surface hover:px-4 md:grid-cols-[5rem_1.3fr_1fr_auto] lg:grid-cols-[25%_1.3fr_1fr_auto]">
                  <span className="label text-cobalt">P—{pad(i + 1)}</span>
                  <span className="font-display text-h4 font-semibold transition-colors group-hover:text-cobalt">{project.name}</span>
                  <span className="label hidden text-subtle md:block">{project.category}</span>
                  <Icon name="arrowDown" size={16} className="text-subtle transition-transform group-hover:translate-y-0.5 group-hover:text-cobalt" />
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
          {projects.map((project, i) => {
            const Layout = layouts[i % layouts.length]
            return <Layout key={project.name} project={project} index={i} />
          })}
        </div>
        <SectionNav current="expertise-projects" className="mt-16 lg:mt-20" />
      </div>
    </section>
  )
}

/* ---------- Experience & education ---------- */

function Experience() {
  return (
    <section id="experience" tabIndex={-1} className="section-y border-y border-line bg-surface">
      <div className="page-wrap">
        <SectionHead index="04" label="Experience" aside="Study and hands-on practice, from engineering foundations to working prototypes.">The Journey <Serif>Behind</Serif> the Code.</SectionHead>
        <ol data-reveal className="mt-14 grid sm:grid-cols-2 sm:gap-y-10 xl:mt-16 xl:grid-cols-4 xl:gap-y-0">
          {journey.map((entry, i) => (
            <li key={`${entry.organisation}-${i}`} className="group relative pb-10 pl-10 last:pb-0 sm:pr-8 sm:pb-0 xl:pt-14 xl:pl-0">
              <span aria-hidden="true" className="absolute top-2 bottom-0 left-[7px] w-px bg-cobalt/25 group-last:hidden sm:bottom-auto sm:h-full sm:group-last:block xl:top-[7px] xl:right-0 xl:left-0 xl:h-px xl:w-auto" />
              <span aria-hidden="true" className="absolute top-0 left-0 size-[15px] rounded-full border-2 border-cobalt bg-surface transition-colors duration-300 group-hover:bg-cobalt" />
              <p className="label flex flex-wrap gap-x-2"><span className="text-cobalt">{pad(i + 1)}</span><span className="text-subtle">— {entry.kind}</span></p>
              <h3 className="mt-4 font-display text-h4 font-semibold">{entry.organisation}</h3>
              {entry.position && <p className="mt-2 text-body font-medium text-ink/85">{entry.position}</p>}
              {entry.start && <p className="label mt-2 text-subtle">{entry.start} — {entry.end || 'Present'}</p>}
              {entry.description && <p className="mt-3 max-w-[34ch] text-body-sm text-subtle">{entry.description}</p>}
              {entry.technologies.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-1.5">{entry.technologies.map(t => <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-micro text-ink/80">{t}</li>)}</ul>
              )}
              {entry.link && <ActionLink url={entry.link} className="mt-3 inline-flex min-h-11 items-center gap-2 font-display text-body-sm font-semibold text-cobalt underline decoration-1 underline-offset-4">Relevant link <Icon name="arrowUpRight" size={15} /></ActionLink>}
            </li>
          ))}
        </ol>
        <SectionNav current="experience" className="mt-14 lg:mt-16" />
      </div>
    </section>
  )
}

function CgpaSeal() {
  return (
    <div className="relative grid size-56 shrink-0 place-items-center rounded-full bg-cobalt text-white sm:size-64">
      <svg aria-hidden="true" viewBox="0 0 240 240" className="absolute inset-0 size-full">
        <defs><path id="seal-ring" d="M120 120m-98 0a98 98 0 1 1 196 0a98 98 0 1 1-196 0" /></defs>
        <circle cx="120" cy="120" r="84" fill="none" stroke="currentColor" strokeOpacity=".3" />
        <text fill="currentColor" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="500" letterSpacing="2">
          <textPath href="#seal-ring" textLength="600" lengthAdjust="spacing">CUMULATIVE GRADE POINT AVERAGE · B.TECH CSE · IIITDM KANCHEEPURAM ·</textPath>
        </text>
      </svg>
      <p className="relative text-center">
        <span className="block font-display text-[3.75rem] leading-none font-bold tracking-[-.05em] sm:text-[4.375rem]">{education.cgpa}</span>
        <span className="label mt-1 block text-white">CGPA</span>
      </p>
    </div>
  )
}

function StatusTag({ status }: { status: Certification['status'] }) {
  if (status === 'Completed') return <span className="label inline-flex items-center gap-1.5 rounded-full bg-cobalt px-2.5 py-1 text-white"><Icon name="check" size={12} />Completed</span>
  if (status === 'In progress') return <span className="label rounded-full border border-dashed border-cobalt px-2.5 py-1 text-cobalt">In progress</span>
  return <span className="label rounded-full border border-line bg-surface px-2.5 py-1 text-subtle">Status not set</span>
}

function Education() {
  const facts = [['Degree', 'Bachelor of Technology'], ['Discipline', 'Computer Science and Engineering'], ['Campus', 'Chennai, India']]
  return (
    <section id="education" tabIndex={-1} className="section-y">
      <div className="page-wrap">
        <SectionHead label="Education">Education <Serif>&</Serif> Certifications.</SectionHead>
        <div data-reveal className="mt-12 grid items-center gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-8">
            <p className="label flex items-center gap-3 text-subtle"><span className="grid size-11 place-items-center rounded-full bg-lavender text-cobalt"><Icon name="school" size={20} /></span>Undergraduate degree</p>
            <h3 className="mt-6 max-w-[26ch] font-display text-h3 font-semibold text-balance">{education.institution}</h3>
            <dl className="mt-8 grid border-t border-line sm:grid-cols-3">
              {facts.map(([term, value]) => (
                <div key={term} className="border-b border-line py-4 sm:border-b-0 sm:pr-6 sm:not-first:border-l sm:not-first:pl-6">
                  <dt className="label text-subtle">{term}</dt>
                  <dd className="mt-2 text-body font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex justify-center lg:col-span-4 lg:justify-end"><CgpaSeal /></div>
        </div>

        <div data-reveal className="mt-20 flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4 lg:mt-28">
          <h3 className="font-display text-h4 font-semibold">Certifications</h3>
          <p className="label text-subtle">{pad(certifications.length)} entries</p>
        </div>
        {/* Certifications are listed as credential rows, distinct from the card layouts elsewhere. */}
        <ul>
          {certifications.map((cert, i) => (
            <li key={i} data-reveal className="group grid gap-5 border-b border-line py-6 sm:grid-cols-[10rem_1fr] sm:gap-6 lg:grid-cols-[14rem_1fr_auto] lg:items-center lg:gap-10">
              <Media
                src={cert.image}
                alt={`${cert.title} certificate`}
                label="[ADD_CERTIFICATE_IMAGE]"
                fit="contain"
                loading="eager"
                className="aspect-[16/10] rounded-md border border-line bg-surface"
                imgClassName="p-1.5"
              >
                <CertificateArt />
              </Media>
              <div className="min-w-0">
                <p className="label text-cobalt">C—{pad(i + 1)} · Credential</p>
                <h4 className="mt-3 font-display text-h4 font-semibold"><Slot value={cert.title} /></h4>
                <dl className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-body-sm">
                  <div className="flex items-center gap-2"><dt className="label text-subtle">Issuer</dt><dd className="min-w-0"><Slot value={cert.organisation} /></dd></div>
                  <div className="flex items-center gap-2"><dt className="label text-subtle">Date</dt><dd className="min-w-0"><Slot value={cert.date} /></dd></div>
                </dl>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:col-start-2 xl:col-start-auto xl:flex-col xl:items-end">
                <StatusTag status={cert.status} />
                <ActionLink url={cert.verificationUrl} className="chip-link">Verify credential <Icon name="arrowUpRight" size={14} /></ActionLink>
              </div>
            </li>
          ))}
        </ul>
        <SectionNav current="about" className="mt-14 lg:mt-16" />
      </div>
    </section>
  )
}

/* ---------- Resume ---------- */

type ResumePreview = { url: string; name: string; kind: 'pdf' | 'image'; local: boolean }

const resumeSkeletonSections = ['Education', 'Skills', 'Projects', 'Achievements']

function ResumeMockup({ onInsert, className = '' }: { onInsert: () => void; className?: string }) {
  const initials = `${profile.firstName[0] ?? ''}${profile.lastName[0] ?? ''}`.toUpperCase()
  return (
    <div className={`relative mx-auto w-full max-w-[25rem] ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -rotate-[2.5deg] rounded-sm bg-lavender" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rotate-[2deg] rounded-sm border border-line bg-surface/85" />
      <div className="relative h-full w-full rounded-sm border border-line bg-surface px-6 pt-7 pb-10 shadow-paper sm:px-7 sm:pt-8">
        <div className="flex items-start justify-between gap-4 border-b-[1.5px] border-ink pb-5">
          <div className="min-w-0">
            <p className="font-display text-[1.125rem] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[1.375rem]">
              {profile.firstName} {profile.lastName}
            </p>
            <p className="mt-1.5 font-mono text-[0.5625rem] leading-[1.55] tracking-[0.08em] text-subtle uppercase sm:text-[0.59375rem]">
              {profile.tagline}
            </p>
          </div>
          <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-cobalt font-display text-[0.625rem] font-bold tracking-[0.02em] text-white sm:size-9">
            {initials}
          </span>
        </div>

        <div className="relative mt-6 sm:mt-7">
          <ul aria-hidden="true" className="space-y-5 sm:space-y-6">
            {resumeSkeletonSections.map(label => (
              <li key={label} className="grid grid-cols-[5.5rem_1fr] items-start gap-3 sm:grid-cols-[6.75rem_1fr] sm:gap-4">
                <span className="font-mono text-[0.5625rem] leading-none font-medium tracking-[0.12em] text-cobalt uppercase sm:text-[0.625rem]">
                  {label}
                </span>
                <span className="space-y-1.5">
                  <span className="block h-[5px] w-[86%] rounded-full bg-lavender" />
                  <span className="block h-[8px] w-full rounded-full border border-line bg-canvas" />
                  <span className="block h-[5px] w-[61%] rounded-full bg-lavender" />
                </span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onInsert}
            className="absolute top-[73%] left-1/2 z-10 inline-flex max-w-full -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-sm border border-dashed border-cobalt/45 bg-surface px-2.5 py-1.5 font-mono text-micro font-medium whitespace-nowrap text-cobalt uppercase transition-colors hover:border-cobalt hover:bg-lavender focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
          >
            <Icon name="image" size={12} />
            INSERT RESUME PREVIEW
          </button>
        </div>
      </div>
    </div>
  )
}

const RESUME_FILENAME = 'Bhanu_Aravapalli_Resume.pdf'

function Resume({
  dialogRef,
  modalOpen,
  onOpenModal,
  onCloseModal,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>
  modalOpen: boolean
  onOpenModal: () => void
  onCloseModal: () => void
}) {
  const notify = useContext(NoticeContext)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dialogTitleId = useId()
  const [localPreview, setLocalPreview] = useState<ResumePreview | null>(null)

  const configuredUrl = !isPlaceholder(profile.resumePdf) ? profile.resumePdf : ''
  const activePreview: ResumePreview | null = localPreview
    ? localPreview
    : configuredUrl
      ? { url: configuredUrl, name: RESUME_FILENAME, kind: 'pdf', local: false }
      : null

  useEffect(() => {
    const urlToRevoke = localPreview?.url
    return () => {
      if (urlToRevoke) URL.revokeObjectURL(urlToRevoke)
    }
  }, [localPreview?.url])

  const triggerUpload = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name)
    const isImage = file.type.startsWith('image/')
    if (!isPdf && !isImage) {
      notify('Please select a PDF file or an image preview.')
      return
    }

    const url = URL.createObjectURL(file)
    setLocalPreview({
      url,
      name: file.name,
      kind: isPdf ? 'pdf' : 'image',
      local: true,
    })
    notify(`Loaded preview: ${file.name}`)
  }

  const clearLocalPreview = () => {
    setLocalPreview(null)
    notify('Resume preview cleared.')
  }

  const openFullScreen = () => {
    onOpenModal()
  }

  const closeFullScreen = () => {
    dialogRef.current?.close()
    onCloseModal()
  }

  const metadata: [string, string][] = [
    ['Document', 'Resume'],
    ['Format', 'PDF'],
    ['Discipline', 'Computer Science and Engineering'],
    ['Institution', profile.institution],
  ]

  const previewHeading = localPreview ? localPreview.name : 'RESUME.PDF'

  const renderDownloadButton = () => {
    if (localPreview) {
      return (
        <a href={localPreview.url} download={localPreview.name} className="btn btn-primary">
          Download PDF <Icon name="download" size={15} />
        </a>
      )
    }
    return (
      <ActionLink url={profile.resumePdf} download={RESUME_FILENAME} className="btn btn-primary">
        Download PDF <Icon name="download" size={15} />
      </ActionLink>
    )
  }

  return (
    <section id="resume" tabIndex={-1} className="section-y bg-surface">
      <div className="page-wrap">
        <SectionHead
          label="Resume"
          aside="Education, technical skills, and projects, summarised in one document."
        >
          A Closer Look at <Serif>My</Serif> Profile.
        </SectionHead>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf,image/*"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Insert resume preview file"
        />

        <div data-reveal className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-6">
          <div className="lg:sticky lg:top-8 lg:col-span-4">
            <dl className="border-t border-line">
              {metadata.map(([term, value]) => (
                <div
                  key={term}
                  className="grid grid-cols-[6.75rem_1fr] items-baseline gap-3 border-b border-line py-4 sm:grid-cols-[7.25rem_1fr] sm:gap-4"
                >
                  <dt className="label text-subtle">{term}</dt>
                  <dd className="text-body font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col items-start gap-3">
              {renderDownloadButton()}
              <button type="button" onClick={openFullScreen} className="btn btn-ghost">
                View Full Screen <Icon name="expand" size={15} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div
              className={`relative flex flex-col overflow-hidden rounded-lg border border-line bg-canvas ${
                activePreview ? '' : 'h-[27rem] sm:h-[33rem] lg:aspect-[6/5] lg:h-auto'
              }`}
            >
              <div
                className={`relative z-20 flex shrink-0 items-center justify-between gap-4 px-5 pt-5 pb-4 sm:px-7 sm:pt-6 ${
                  activePreview ? 'border-b border-line bg-canvas' : ''
                }`}
              >
                <span className="label truncate text-subtle">{previewHeading}</span>
                <div className="flex shrink-0 items-center gap-3">
                  {localPreview && (
                    <>
                      <button
                        type="button"
                        onClick={triggerUpload}
                        className="label text-cobalt transition-colors hover:text-ink"
                      >
                        Change
                      </button>
                      <button
                        type="button"
                        onClick={clearLocalPreview}
                        className="label text-subtle transition-colors hover:text-ink"
                      >
                        Remove
                      </button>
                    </>
                  )}
                  {activePreview && (
                    <a
                      href={activePreview.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label inline-flex items-center gap-1 text-cobalt transition-colors hover:text-ink"
                    >
                      Open <Icon name="arrowUpRight" size={12} />
                    </a>
                  )}
                  <span className="label text-subtle">Preview</span>
                </div>
              </div>

              {activePreview ? (
                <div className="relative aspect-[210/297] w-full bg-surface">
                  {activePreview.kind === 'pdf' ? (
                    modalOpen ? (
                      <div className="flex size-full items-center justify-center bg-canvas px-6 text-center">
                        <p className="label text-subtle">Viewing resume in full screen…</p>
                      </div>
                    ) : (
                      <iframe
                        src={`${activePreview.url}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                        title="Resume PDF preview"
                        className="block size-full border-0 bg-surface"
                      />
                    )
                  ) : (
                    <img
                      src={activePreview.url}
                      alt="Resume preview"
                      className="block size-full bg-surface object-contain p-3"
                    />
                  )}
                </div>
              ) : (
                <div className="relative flex min-h-0 flex-1 justify-center overflow-hidden px-6 pt-3 sm:px-10 sm:pt-4">
                  <ResumeMockup onInsert={triggerUpload} className="h-[115%]" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        onClose={onCloseModal}
        onClick={event => {
          if (event.target === event.currentTarget) closeFullScreen()
        }}
        className="m-auto h-[92dvh] w-[min(94vw,68rem)] overflow-hidden rounded-lg border border-line bg-surface p-0 text-ink shadow-paper backdrop:bg-night/75 backdrop:backdrop-blur-xs open:flex open:flex-col"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line bg-canvas px-4 py-3 sm:px-6">
          <h3 id={dialogTitleId} className="label truncate text-subtle">
            {previewHeading}
          </h3>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {activePreview && (
              <>
                <a
                  href={activePreview.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open resume in a new tab"
                  className="btn btn-ghost hidden sm:inline-flex"
                >
                  Open in New Tab <Icon name="arrowUpRight" size={15} />
                </a>
                <a
                  href={activePreview.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open resume in a new tab"
                  className="grid size-11 shrink-0 place-items-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-cobalt hover:text-cobalt sm:hidden"
                >
                  <Icon name="arrowUpRight" size={18} />
                </a>
              </>
            )}
            {renderDownloadButton()}
            <button
              type="button"
              onClick={closeFullScreen}
              aria-label="Close full screen preview"
              className="grid size-11 shrink-0 place-items-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <Icon name="close" size={18} />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-auto bg-canvas">
          {activePreview ? (
            activePreview.kind === 'pdf' ? (
              <iframe
                src={activePreview.url}
                title="Resume PDF full screen preview"
                className="size-full border-0 bg-surface"
              />
            ) : (
              <div className="flex min-h-full items-start justify-center p-4 sm:p-8">
                <img
                  src={activePreview.url}
                  alt="Resume full screen preview"
                  className="h-auto max-w-full rounded-sm border border-line bg-surface shadow-paper"
                />
              </div>
            )
          ) : (
            <div className="flex min-h-full flex-col items-center justify-center px-6 py-8 sm:px-10 sm:py-10">
              <ResumeMockup onInsert={triggerUpload} className="h-[29rem]" />
              <p className="mt-6 max-w-[46ch] text-center font-mono text-micro leading-relaxed text-subtle">
                Insert a PDF or image to preview it here, or update profile.resumePdf in src/content.ts to embed it permanently.
              </p>
            </div>
          )}
        </div>
      </dialog>
    </section>
  )
}

/* ---------- Contact & footer ---------- */

function Contact({ onOpenResume }: { onOpenResume: () => void }) {
  const emailAddress = profile.email.replace(/^mailto:/i, '')
  const phoneUrl = isPlaceholder(profile.phone) ? profile.phone : `tel:${profile.phone.replace(/[^\d+]/g, '')}`
  const rowClass =
    'group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-night-text/15 py-6 text-left transition-[background-color,padding] duration-300 hover:bg-cobalt hover:px-5 md:grid-cols-[4rem_1fr_8rem_auto] md:py-7 xl:grid-cols-[25%_1fr_12rem_auto]'

  const rows: {
    label: string
    kind: string
    icon: IconName
    ariaLabel: string
    href?: string
    external?: boolean
    preserveCase?: boolean
    onClick?: () => void
  }[] = [
    {
      label: emailAddress,
      kind: 'Email',
      icon: 'mail',
      ariaLabel: `Email ${emailAddress}`,
      href: `mailto:${emailAddress}`,
      preserveCase: true,
    },
    {
      label: profile.phone,
      kind: 'Phone',
      icon: 'phone',
      ariaLabel: `Call ${profile.phone}`,
      href: phoneUrl,
    },
    {
      label: 'Connect on LinkedIn',
      kind: 'LinkedIn',
      icon: 'linkedin',
      ariaLabel: 'Connect on LinkedIn (opens in a new tab)',
      href: profile.linkedin,
      external: true,
    },
    {
      label: 'Explore GitHub',
      kind: 'GitHub',
      icon: 'github',
      ariaLabel: 'Explore GitHub (opens in a new tab)',
      href: profile.github,
      external: true,
    },
    {
      label: 'View Resume',
      kind: 'Resume',
      icon: 'file',
      ariaLabel: 'View Resume',
      onClick: onOpenResume,
    },
  ]

  return (
    <section id="contact" tabIndex={-1} className="bg-night text-night-text">
      <div className="page-wrap pt-16 pb-14 md:pt-20 md:pb-20">
        <div data-reveal className="grid gap-6 lg:grid-cols-12">
          <p className="label flex items-center gap-2 text-night-text/70 lg:col-span-3">Contact</p>
          <div className="lg:col-span-9">
            <h2 className="max-w-[16ch] font-display text-statement font-bold text-balance">Have Something <Serif className="text-periwinkle">Interesting</Serif> in Mind?</h2>
            <p className="mt-8 max-w-[52ch] text-body text-night-text/75">{contact.text}</p>
          </div>
        </div>
        <ul data-reveal className="mt-14 border-t border-night-text/15 lg:mt-20">
          {rows.map((row, i) => {
            const atIndex = row.preserveCase ? row.label.indexOf('@') : -1
            const displayLabel =
              atIndex > 0 ? (
                <>
                  {row.label.slice(0, atIndex)}
                  <wbr />
                  {row.label.slice(atIndex)}
                </>
              ) : (
                row.label
              )
            const content = (
              <>
                <span className="label text-night-text/60 group-hover:text-white">{pad(i + 1)}</span>
                <span
                  className={
                    row.preserveCase
                      ? 'min-w-0 font-display text-contact font-semibold [overflow-wrap:anywhere]'
                      : 'font-display text-contact font-semibold uppercase'
                  }
                >
                  {displayLabel}
                </span>
                <span className="label hidden text-night-text/60 group-hover:text-white md:block">{row.kind}</span>
                <span className="grid size-11 place-items-center rounded-full border border-night-text/25 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-cobalt md:size-12"><Icon name={row.icon} size={19} /></span>
              </>
            )
            return (
              <li key={row.label}>
                {row.onClick ? (
                  <button type="button" onClick={row.onClick} aria-label={row.ariaLabel} className={`${rowClass} cursor-pointer`}>
                    {content}
                  </button>
                ) : (
                  <a
                    href={row.href}
                    aria-label={row.ariaLabel}
                    target={row.external ? '_blank' : undefined}
                    rel={row.external ? 'noopener noreferrer' : undefined}
                    className={rowClass}
                  >
                    {content}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
        <SectionNav current="contact" dark className="mt-14 lg:mt-16" />
      </div>
    </section>
  )
}

function FooterAvatar() {
  const [failed, setFailed] = useState(false)
  if (!isPlaceholder(profile.aboutImage) && !failed) {
    return (
      <img
        src={profile.aboutImage}
        alt="Bhanu Aravapalli"
        width={1080}
        height={1217}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="size-12 shrink-0 overflow-hidden rounded-full object-cover object-[50%_18%] ring-1 ring-night-text/20"
      />
    )
  }
  return (
    <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-cobalt font-display text-base font-bold tracking-[-.04em] text-white">B<span className="font-serif font-normal italic">a</span></span>
  )
}

function Footer() {
  const socials: [string, string, IconName][] = [['GitHub', profile.github, 'github'], ['LinkedIn', profile.linkedin, 'linkedin'], ['Email', profile.email, 'mail']]
  return (
    <footer className="bg-night text-night-text">
      <div className="page-wrap pb-10">
        <div className="grid gap-10 border-t border-night-text/15 pt-10 md:grid-cols-12 md:gap-6">
          <div className="flex items-start gap-4 md:col-span-5">
            <FooterAvatar />
            <div><p className="font-display text-h4 font-semibold">Bhanu Aravapalli</p><p className="label mt-2 text-night-text/65">{profile.tagline}</p></div>
          </div>
          <nav aria-label="Footer" className="md:col-span-4">
            <ul className="grid gap-y-1">
              {navigation.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="label inline-flex min-h-9 items-center gap-2.5 pr-3 text-night-text/75 transition-colors hover:text-periwinkle">
                    <span className="font-mono text-periwinkle tabular-nums">{item.index}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col items-start gap-4 md:col-span-3 md:items-end">
            <ul className="flex gap-2">
              {socials.map(([label, url, icon]) => (
                <li key={label}><ActionLink url={url} className="grid size-11 place-items-center rounded-full border border-night-text/25 transition-colors hover:border-cobalt hover:bg-cobalt"><Icon name={icon} size={18} /><span className="sr-only">{label}</span></ActionLink></li>
              ))}
            </ul>
            <a href="#home" className="btn btn-on-dark group">Back to Top <Icon name="arrowUp" size={15} className="transition-transform group-hover:-translate-y-0.5" /></a>
          </div>
        </div>
        <div className="label mt-10 flex flex-wrap justify-between gap-4 border-t border-night-text/15 pt-6 text-night-text/65">
          <p>© 2026 Bhanu Aravapalli. All rights reserved.</p>
          <p>Full-Stack Developer · Software Engineer</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [active, setActive] = useState<NavId>('home')
  const [notice, setNotice] = useState<{ id: number; text: string } | null>(null)
  const notify = useCallback((text: string) => setNotice({ id: Date.now(), text }), [])
  const resumeDialogRef = useRef<HTMLDialogElement>(null)
  const [resumeModalOpen, setResumeModalOpen] = useState(false)
  const openResumeModal = useCallback(() => {
    setResumeModalOpen(true)
    resumeDialogRef.current?.showModal()
  }, [])
  const closeResumeModal = useCallback(() => setResumeModalOpen(false), [])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 2800)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    const ids = Object.keys(sectionToNav)
    const update = () => {
      const line = window.innerHeight * 0.35
      let current = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) current = 'contact'
      setActive(sectionToNav[current])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    root.classList.add('reveal')
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { rootMargin: '0px 0px -6% 0px', threshold: 0.04 })
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
    return () => { observer.disconnect(); root.classList.remove('reveal') }
  }, [])

  return (
    <NoticeContext.Provider value={notify}>
      <a href="#main" className="sr-only rounded-full bg-cobalt px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50">Skip to content</a>
      <Navigation active={active} />
      <main id="main" tabIndex={-1}>
        {/* 01 — HOME */}
        <Hero />

        {/* 02 — ABOUT (includes Education & Certifications) */}
        <About />
        <Education />

        {/* 03 — EXPERTISE & PROJECTS (Skills & all 4 Projects) */}
        <div id="expertise-projects" tabIndex={-1}>
          <Skills />
          <Projects />
        </div>

        {/* 04 — EXPERIENCE */}
        <Experience />

        {/* RESUME */}
        <Resume
          dialogRef={resumeDialogRef}
          modalOpen={resumeModalOpen}
          onOpenModal={openResumeModal}
          onCloseModal={closeResumeModal}
        />

        {/* 05 — CONTACT */}
        <Contact onOpenResume={openResumeModal} />
      </main>
      <Footer />
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {notice && <p key={notice.id} className="animate-toast rounded-full bg-ink px-5 py-3 font-mono text-micro text-night-text shadow-float">{notice.text}</p>}
      </div>
    </NoticeContext.Provider>
  )
}
