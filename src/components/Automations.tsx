import { ArrowUpRight } from 'lucide-react'
import { SectionHeader } from './ui/SectionHeader'

interface Automation {
  name: string
  cadence: string
  description: string
  how: string
  url: string
  logo: string
  screenshot: string
}

const automations: Automation[] = [
  {
    name: 'The AI Gazette',
    cadence: 'Twice a day · News',
    description:
      "An agent gathers the day's AI news, checks each story against its sources and lays it out as a vintage newspaper: a new edition every morning and afternoon, plus a daily GitHub trending page.",
    how: 'Scheduled agent runs → research → fact check → publish',
    url: 'https://luongnv.com/news/',
    logo: '/images/projects/ai-gazette.svg',
    screenshot: '/images/projects/screenshots/ai-gazette.webp',
  },
  {
    name: 'Build Wiz AI Podcasts',
    cadence: '4 shows · Audio',
    description:
      "Four AI-voiced shows made with DropCast: big AI ideas, marketing for the AI era, the day's AI news, and bedtime stories in English, French and Vietnamese. Every episode is written from a public source, checked against it and credits it.",
    how: 'Source → script → synthetic voices → Spotify, Apple Podcasts, YouTube',
    url: 'https://luongnv.com/podcast/',
    logo: '/images/projects/podcasts.svg',
    screenshot: '/images/projects/screenshots/podcasts.webp',
  },
  {
    name: 'Token Hunter',
    cadence: 'Daily · Free AI credits',
    description:
      "Agents hunt for free AI credits and token offers every day, verify each one against the provider's official page, and keep the catalog fresh, moving expired offers to an archive.",
    how: 'Daily scout → verify source → publish catalog → re-check every offer',
    url: 'https://freetokens.custats.info/',
    logo: '/images/projects/freetokens.svg',
    screenshot: '/images/projects/screenshots/token-hunter.webp',
  },
]

export function Automations() {
  return (
    <section id="automations" className="section">
      <div className="container-custom">
        <SectionHeader
          index="05"
          label="Automations"
          title="Workflows that run on their own"
          lede="Agent pipelines I set up once that keep researching, checking and publishing on schedule."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {automations.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.name} — visit website`}
              className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,.7)] focus-ring"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--border)]">
                <img
                  src={item.screenshot}
                  alt={`${item.name}, an automated workflow by Luong Nguyen, live at ${item.url.replace(/^https?:\/\//, '')}`}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-grow flex-col p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-primary)]">
                    <img
                      src={item.logo}
                      alt=""
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      className="h-7 w-7 rounded-md object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-semibold text-[var(--text-primary)]">{item.name}</h3>
                    <span className="inline-block text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {item.cadence}
                    </span>
                  </div>
                </div>

                <p className="mt-3 flex-grow text-sm leading-relaxed text-[var(--text-secondary)]">{item.description}</p>

                <p className="mt-3 font-mono text-xs leading-relaxed text-[var(--text-muted)]">{item.how}</p>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                  <span className="truncate font-mono text-xs text-[var(--text-muted)]">
                    {item.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-[var(--text-muted)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]"
                  />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
