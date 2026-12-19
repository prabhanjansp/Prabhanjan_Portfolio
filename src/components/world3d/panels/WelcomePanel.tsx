import { Compass, Download, MapPin, Sparkles } from 'lucide-react';
import pp from '@/assets/pp.jpg';
import { DESTINATIONS, DEVELOPER_PROFILE } from '@/data/world';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import type { DestinationId } from '@/types';
import { soundEffects } from '@/utils/sound';

export function WelcomePanel() {
  const closePanel = usePortfolioStore((state) => state.closePanel);
  const jumpToDestination = usePortfolioStore(
    (state) => state.jumpToDestination,
  );

  const navigateToStop = (id: DestinationId) => {
    soundEffects.click();
    jumpToDestination(id, true);
  };

  const handleStartJourney = () => {
    soundEffects.click();
    closePanel();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-orange-500/25 bg-gradient-to-br from-orange-500/10 via-zinc-900 to-zinc-950 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-mono text-xs font-medium text-orange-300">
            <Sparkles className="h-3.5 w-3.5" />
            Walk Through My Developer Journey
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          <img
            src={pp}
            alt={DEVELOPER_PROFILE.name}
            className="h-16 w-16 shrink-0 rounded-2xl border-2 border-orange-500/50 object-cover shadow-lg"
          />
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              {DEVELOPER_PROFILE.name}
            </h3>
            <p className="mt-0.5 font-mono text-xs font-medium text-orange-400 sm:text-sm">
              {DEVELOPER_PROFILE.title}
            </p>
            <div className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-orange-400" />
              <span>{DEVELOPER_PROFILE.location}</span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-200">
          {DEVELOPER_PROFILE.welcomeMessage}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
          {DEVELOPER_PROFILE.shortIntro}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleStartJourney}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-95 sm:text-sm"
          >
            <Compass className="h-4 w-4" />
            Start Journey
          </button>

          <a
            href={DEVELOPER_PROFILE.resumeUrl}
            download={DEVELOPER_PROFILE.resumeFileName}
            onClick={() => soundEffects.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 font-mono text-xs font-semibold text-zinc-100 transition hover:border-orange-500/60 hover:text-orange-300 sm:text-sm"
          >
            <Download className="h-4 w-4 text-orange-400" />
            Download CV
          </a>
        </div>
      </div>

      <div>
        <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
          {'// stops along the road (click to jump)'}
        </h4>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {DESTINATIONS.slice(1).map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => navigateToStop(dest.id)}
              className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/75 p-3 text-left transition hover:border-orange-500/50 hover:bg-zinc-900"
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold text-zinc-950"
                style={{ backgroundColor: dest.themeColor }}
              >
                0{dest.order}
              </span>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white">
                  {dest.title}
                </div>
                <div className="truncate text-[11px] text-zinc-400">
                  {dest.subtitle}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
