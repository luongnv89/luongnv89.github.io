import { Star, GitFork, ExternalLink, Github, ArrowRight } from 'lucide-react'
import { PortfolioRow } from './PortfolioCard'
import { SectionHeader } from './ui/SectionHeader'
import { AppLink } from '@/lib/router'
import { formatCount } from '@/lib/utils'
import portfolioData from '@/data/portfolio.json'

/** Repos rendered as large flagship cards with screenshots. */
const FLAGSHIP_NAMES = ['claude-howto', 'agent-skill-manager']

/**
 * Projects whose canonical card already lives in Products/Automations (#56):
 * music-cli is the Products "music" card, freetokens is Automations
 * "Token Hunter", news is Automations "The AI Gazette". One full card per
 * project on the homepage; these stay reachable on /projects.
 */
const CANONICAL_ELSEWHERE = ['music-cli', 'freetokens', 'news']

/** Curated homepage subset; the long tail lives on /projects (#56). */
const FEATURED_OSS_LIMIT = 8

const flagshipMeta: Record<string, { headline: string; screenshot: string }> = {
  'claude-howto': {
    headline: 'The visual, example-driven guide to Claude Code — from basics to advanced agents, in 5 languages.',
    screenshot: '/images/projects/screenshots/claude-howto.webp',
  },
  'agent-skill-manager': {
    headline: "One tool to manage every AI agent's skills — install, audit, and organize 6,000+ skills across 21 coding agents, including Claude Code, Codex and Cursor.",
    screenshot: '/images/projects/screenshots/asm.webp',
  },
}

export function Portfolio() {
  const flagships = portfolioData.projects
    .filter((p) => FLAGSHIP_NAMES.includes(p.name))
    .map((p) => ({
      ...p,
      displayName: p.name === 'agent-skill-manager' ? 'asm' : p.name,
      ...flagshipMeta[p.name],
    }))

  const rest = portfolioData.projects.filter(
    (p) => !FLAGSHIP_NAMES.includes(p.name) && !CANONICAL_ELSEWHERE.includes(p.name)
  )
  const featuredOssProjects = rest.slice(0, FEATURED_OSS_LIMIT)
  const totalProjects = portfolioData.projects.length
  const shownCount = flagships.length + featuredOssProjects.length

  return (
    <section id="open-source" className="section">
      {/* Legacy anchor alias: /#oss predates the Open Source label (#67). */}
      <span id="oss" aria-hidden className="block h-0 scroll-mt-20" />
      <div className="container-custom">
        <SectionHeader
          index="06"
          label="Open Source"
          title="Built in the open"
          lede="Tools I build in the open — for AI agent workflows, developer productivity, and everything in between."
        />

        {/* Flagship projects */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {flagships.map((project) => (
            <div
              key={project.name}
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,.7)]"
            >
              <a
                href={project.landingPage ?? project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.displayName} — visit website`}
                className="relative block aspect-[16/9] overflow-hidden border-b border-[var(--border)] focus-ring"
              >
                <img
                  src={project.screenshot}
                  alt={`${project.displayName} — AI-powered developer tool by Luong Nguyen, open-source on GitHub`}
                  width={640}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </a>

              <div className="flex flex-grow flex-col p-6">
                <div className="flex items-center gap-3">
                  <img
                    src={project.logo}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    className="h-10 w-10 rounded-lg object-contain"
                  />
                  <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                    {project.displayName}
                  </h3>
                </div>

                <p className="mt-3 flex-grow text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.headline}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-4 text-sm">
                  <span className="flex items-center gap-1.5 font-medium text-accent">
                    <Star size={15} />
                    {formatCount(project.stars)} stars
                  </span>
                  {project.forks !== undefined && (
                    <span className="flex items-center gap-1.5 text-[var(--text-muted)]">
                      <GitFork size={15} />
                      {formatCount(project.forks)} forks
                    </span>
                  )}
                  <span className="ml-auto flex items-center gap-4">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.displayName} on GitHub`}
                      className="inline-flex items-center gap-1.5 rounded-md font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-ring"
                    >
                      <Github size={15} />
                      GitHub
                    </a>
                    {project.landingPage && (
                      <a
                        href={project.landingPage}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.displayName} — visit website`}
                        className="inline-flex items-center gap-1.5 rounded-md font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-ring"
                      >
                        <ExternalLink size={15} />
                        Website
                      </a>
                    )}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Curated project list; long tail on /projects (#56) */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] divide-y divide-[var(--border)] overflow-hidden">
          {featuredOssProjects.map((project) => (
            <PortfolioRow key={`oss-${project.name}`} project={project} />
          ))}
        </div>

        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--text-secondary)]">
          <span>
            Showing {shownCount} of {totalProjects} projects
          </span>
          <AppLink
            to="/projects/"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] underline decoration-[var(--border-hover)] underline-offset-4 hover:decoration-[var(--accent)] focus-ring rounded-md"
          >
            View all projects
            <ArrowRight size={15} aria-hidden="true" />
          </AppLink>
        </p>
      </div>
    </section>
  )
}
