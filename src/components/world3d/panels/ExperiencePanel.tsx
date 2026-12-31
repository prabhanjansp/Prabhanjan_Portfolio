import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE_ENTRIES } from '@/data/world';

export function ExperiencePanel() {
  const isCurrent = (duration: string) => {
    const lower = duration.toLowerCase();
    return lower.includes('present') || lower.includes('current');
  };

  return (
    <div className="relative space-y-5 pl-5 before:absolute before:bottom-3 before:left-2 before:top-3 before:w-px before:bg-gradient-to-b before:from-orange-500 before:via-indigo-500 before:to-transparent sm:pl-6 sm:before:left-2.5">
      {EXPERIENCE_ENTRIES.map((entry) => {
        const current = isCurrent(entry.duration);

        return (
          <article
            key={entry.id}
            className="relative rounded-2xl border border-zinc-800 bg-zinc-950/75 p-4 shadow-md sm:p-5"
          >
            {/* Timeline Node */}
            <span
              aria-hidden="true"
              className="absolute -left-[20px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-indigo-400 bg-zinc-950 sm:-left-[22px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            </span>

            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-mono text-sm font-bold text-white sm:text-base">
                    {entry.designation}
                  </h3>
                  {current && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                      Now
                    </span>
                  )}
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-orange-400 sm:text-sm">
                  <Briefcase className="h-3.5 w-3.5 shrink-0" />
                  <span>@ {entry.company}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-400 sm:flex-col sm:items-end sm:gap-1">
                <span className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono text-zinc-200">
                  <Calendar className="h-3 w-3 text-indigo-400" />
                  {entry.duration}
                </span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <MapPin className="h-3 w-3" />
                  {entry.location}
                </span>
                {entry.employmentType && (
                  <span className="inline-flex items-center rounded-md border border-orange-500/30 bg-orange-500/15 px-2 py-0.5 font-mono text-[10px] text-orange-300">
                    {entry.employmentType}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-3 text-xs text-zinc-300">
              <ul className="space-y-1.5 font-mono leading-relaxed">
                {entry.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {entry.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
