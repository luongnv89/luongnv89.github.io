import { ArrowUpRight } from 'lucide-react'
import { SectionHeader } from './ui/SectionHeader'
import postsData from '@/data/posts.json'

// Posts live in src/data/posts.json so scripts/generate-agent-files.mjs
// derives sitemap.xml/llms.txt writing entries from the same source (#57).
const posts = postsData.posts

export function Blog() {
  return (
    <section id="writing" className="section">
      {/* Legacy anchor alias: /#blog predates the Writing label (#67). */}
      <span id="blog" aria-hidden className="block h-0 scroll-mt-20" />
      <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <SectionHeader
            index="07"
            label="Writing"
            title="Latest writing"
            lede="Notes on AI agents, security and the craft of shipping software."
            className="mb-0"
          />
          <a
            className="btn-link mt-8 text-sm"
            href="https://medium.com/@luongnv89"
            target="_blank"
            rel="noopener noreferrer"
          >
            All articles on Medium
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="lg:col-span-8">
          <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {posts.slice(0, 6).map((post) => (
              <li key={post.title} className="py-5 grid sm:grid-cols-[7rem_1fr] gap-x-6 gap-y-2">
                <time
                  dateTime={post.date}
                  className="font-mono text-xs text-[var(--text-muted)] pt-1"
                >
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </time>
                <div>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md text-base md:text-lg font-medium leading-snug text-[var(--text-primary)] decoration-[var(--accent)] decoration-2 underline-offset-4 hover:underline focus-visible:underline focus-ring"
                  >
                    {post.title}
                  </a>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)] line-clamp-2">
                    {post.excerpt}
                  </p>
                  {post.extraLinks && (
                    <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                      Also on:{' '}
                      {post.extraLinks.map((link, i) => (
                        <span key={link.label}>
                          {i > 0 && ' · '}
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${post.title} on ${link.label}`}
                            className="rounded-sm hover:text-[var(--text-primary)] hover:underline decoration-[var(--accent)] underline-offset-2 focus-ring"
                          >
                            {link.label}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
