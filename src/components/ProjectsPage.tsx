import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { AppLink } from '@/lib/router'
import { PortfolioRow } from './PortfolioCard'
import { Footer } from './layout/Footer'
import portfolioData from '@/data/portfolio.json'

/**
 * Dedicated long-tail page (#56): every open-source project in one list.
 * The homepage shows a curated subset; nothing that was reachable there
 * becomes unreachable — this page carries the full portfolio data.
 */
export function ProjectsPage() {
  const projects = portfolioData.projects

  useEffect(() => {
    window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = 'Projects | Luong Nguyen'
    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <>
      <main className="relative z-10 pt-24 pb-16 md:pt-28 md:pb-24">
        <div className="container-custom">
          <AppLink
            to="/"
            className="-my-3 inline-flex items-center gap-2 py-3 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-ring rounded-md"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to home
          </AppLink>

          <h1 className="display mt-6 text-4xl md:text-5xl text-[var(--text-primary)]">
            Projects
          </h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
            All {projects.length} open-source projects, from flagship tools to
            small experiments. The homepage shows a curated set; this is the
            full list.
          </p>
        </div>

        <section className="mt-10 border-t border-[var(--border)] py-10 md:py-12">
          <div className="container-custom">
            <h2 className="sr-only">All projects</h2>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] divide-y divide-[var(--border)] overflow-hidden">
              {projects.map((project) => (
                <PortfolioRow
                  key={`all-${project.name}`}
                  project={{
                    ...project,
                    displayName:
                      project.name === 'agent-skill-manager' ? 'asm' : undefined,
                  }}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer className="relative z-10" />
    </>
  )
}
