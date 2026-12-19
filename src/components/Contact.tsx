import { Mail, MapPin, FileText, Download } from 'lucide-react'
import { SectionHeader } from './ui/SectionHeader'

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeader
            index="08"
            label="Contact"
            title="Let's build something secure and useful."
            lede="Consulting, collaboration on AI agent tooling or network security, or just a hello — my inbox is open."
            align="center"
            className="mb-8"
          />

          <a
            href="mailto:contact@luongnv.com"
            className="font-mono text-lg md:text-xl text-[var(--text-primary)] underline decoration-[var(--border-hover)] underline-offset-8 hover:decoration-[var(--accent)]"
          >
            contact@luongnv.com
          </a>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="mailto:contact@luongnv.com" className="btn-primary">
              <Mail size={16} />
              Say hello
            </a>
            <a
              href="/cv/Luong_NGUYEN_CV.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FileText size={16} />
              View CV
            </a>
            <a href="/cv/Luong_NGUYEN_CV.pdf" download className="btn-secondary">
              <Download size={16} />
              Download PDF
            </a>
          </div>

          <p className="mt-8 flex justify-center items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
            <MapPin size={14} />
            Paris, France · CET
          </p>

        </div>
      </div>
    </section>
  )
}
