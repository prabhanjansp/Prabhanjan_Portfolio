import { Compass, Heart, Target, User } from 'lucide-react';
import pp from '@/assets/pp.jpg';
import { ABOUT_CONTENT, DEVELOPER_PROFILE } from '@/data/world';

export function AboutPanel() {
  return (
    <div className="space-y-5">
      <section className="flex flex-col gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-4 sm:flex-row sm:items-center sm:p-5">
        <img
          src={pp}
          alt={DEVELOPER_PROFILE.name}
          className="h-16 w-16 shrink-0 rounded-2xl border border-emerald-500/40 object-cover"
        />
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <User className="h-3.5 w-3.5" />
            Professional Summary
          </div>
          <p className="mt-2 text-sm leading-relaxed text-zinc-200">
            {ABOUT_CONTENT.summary}
          </p>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
          <Compass className="h-3.5 w-3.5 text-orange-400" />
          Developer Journey
        </div>
        <div className="mt-3 space-y-3">
          {ABOUT_CONTENT.journeyStory.map((paragraph, idx) => (
            <p
              key={idx}
              className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4 text-sm leading-relaxed text-zinc-300"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <Heart className="h-3.5 w-3.5 text-rose-400" />
            Core Focus
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {ABOUT_CONTENT.coreInterests.map((interest) => (
              <span
                key={interest}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-200"
              >
                {interest}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <Target className="h-3.5 w-3.5 text-orange-400" />
            Engineering Goals
          </div>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-300">
            {ABOUT_CONTENT.careerGoals.map((goal, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 font-mono text-xs leading-relaxed text-zinc-300">
        {ABOUT_CONTENT.personalNote}
      </section>
    </div>
  );
}
