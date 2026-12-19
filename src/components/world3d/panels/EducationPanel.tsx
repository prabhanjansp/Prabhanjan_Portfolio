import { Award, BookOpen, ExternalLink, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_CONTENT } from '@/data/world';
import { soundEffects } from '@/utils/sound';

export function EducationPanel() {
  return (
    <div className="space-y-6">
      {/* Degrees */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-orange-400">
          <GraduationCap className="h-4 w-4" />
          Academic Degrees
        </div>
        {EDUCATION_CONTENT.degrees.map((degree, index) => (
          <div
            key={degree.id}
            className="rounded-2xl border border-orange-500/25 bg-orange-500/5 p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-mono text-sm font-bold text-white sm:text-base">
                    {degree.degree}
                  </h3>
                  {index === 0 && (
                    <span className="rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Latest
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs font-medium text-orange-300 sm:text-sm">
                  @ {degree.institution}
                </p>
                {degree.location && (
                  <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                    <MapPin className="h-3 w-3" />
                    {degree.location}
                  </p>
                )}
              </div>
              <span className="rounded-full border border-orange-500/30 bg-zinc-900 px-3 py-1 font-mono text-xs text-orange-300">
                {degree.graduationYear}
              </span>
            </div>

            <ul className="mt-4 grid gap-1.5 font-mono text-xs text-zinc-300 sm:grid-cols-2">
              {degree.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Certifications */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
          <Award className="h-4 w-4 text-rose-400" />
          Verified Certifications ({EDUCATION_CONTENT.certifications.length})
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {EDUCATION_CONTENT.certifications.map((cert, idx) => (
            <div
              key={`${cert.name}-${idx}`}
              className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-950/75 p-4"
            >
              <div>
                <h4 className="font-mono text-xs font-bold text-white">
                  {cert.name}
                </h4>
                <p className="mt-1 font-mono text-[11px] text-orange-400">
                  @ {cert.issuer} &middot; {cert.year}
                </p>
                {cert.description && (
                  <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">
                    {cert.description}
                  </p>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 border-t border-zinc-800 pt-3">
                <span className="truncate font-mono text-[10px] text-zinc-500">
                  {cert.expires ? `Expires ${cert.expires}` : cert.credentialId ? `ID: ${cert.credentialId.slice(0, 12)}` : ''}
                </span>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={() => soundEffects.click()}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 px-2.5 py-1 font-mono text-[11px] font-semibold text-white transition hover:opacity-95"
                  >
                    Verify
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Journey */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
          <BookOpen className="h-4 w-4 text-emerald-400" />
          Continuous Learning
        </div>
        <div className="space-y-2">
          {EDUCATION_CONTENT.learningJourney.map((note, idx) => (
            <p
              key={idx}
              className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4 text-xs leading-relaxed text-zinc-300"
            >
              {note}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
