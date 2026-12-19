import { Suspense, lazy, useEffect, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { DESTINATIONS, DESTINATION_MAP } from '@/data/world';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import type { DestinationId } from '@/types';
import { soundEffects } from '@/utils/sound';
import { AboutPanel } from './AboutPanel';
import { EducationPanel } from './EducationPanel';
import { ExperiencePanel } from './ExperiencePanel';
import { ProjectsPanel } from './ProjectsPanel';
import { SkillsPanel } from './SkillsPanel';
import { WelcomePanel } from './WelcomePanel';

const ContactPanel = lazy(() =>
  import('./ContactPanel').then((mod) => ({ default: mod.ContactPanel })),
);

const PANEL_REGISTRY: Record<DestinationId, ComponentType> = {
  welcome: WelcomePanel,
  about: AboutPanel,
  experience: ExperiencePanel,
  skills: SkillsPanel,
  education: EducationPanel,
  projects: ProjectsPanel,
  contact: ContactPanel,
};

export function DestinationPanelHost() {
  const isPanelOpen = usePortfolioStore((state) => state.isPanelOpen);
  const activePanelId = usePortfolioStore((state) => state.activePanelId);
  const visitedDestinations = usePortfolioStore(
    (state) => state.visitedDestinations,
  );
  const journeyProgress = usePortfolioStore((state) => state.journeyProgress);
  const closePanel = usePortfolioStore((state) => state.closePanel);
  const jumpToDestination = usePortfolioStore(
    (state) => state.jumpToDestination,
  );

  useEffect(() => {
    if (isPanelOpen) {
      soundEffects.panelOpen();
    }
  }, [isPanelOpen, activePanelId]);

  const destination = activePanelId ? DESTINATION_MAP[activePanelId] : null;
  const ActiveContent = activePanelId ? PANEL_REGISTRY[activePanelId] : null;

  const currentIndex = destination
    ? DESTINATIONS.findIndex((d) => d.id === destination.id)
    : -1;
  const prevDestination =
    currentIndex > 0 ? DESTINATIONS[currentIndex - 1] : null;
  const nextDestination =
    currentIndex >= 0 && currentIndex < DESTINATIONS.length - 1
      ? DESTINATIONS[currentIndex + 1]
      : null;

  const handleClose = () => {
    soundEffects.panelClose();
    closePanel();
  };

  return (
    <AnimatePresence>
      {isPanelOpen && destination && ActiveContent && (
        <motion.div
          key="panel-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-30 flex items-center justify-center bg-zinc-950/75 p-2.5 backdrop-blur-sm sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="destination-panel-title"
          onClick={handleClose}
        >
          <motion.div
            key={destination.id}
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-zinc-700/80 bg-zinc-900/95 shadow-2xl"
          >
            {/* Header */}
            <header className="flex items-start justify-between gap-3 border-b border-zinc-800 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
              <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
                <span
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl font-mono text-xs font-bold text-zinc-950 shadow-sm sm:h-10 sm:w-10 sm:text-sm"
                  style={{ backgroundColor: destination.themeColor }}
                >
                  0{destination.order}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-orange-400">
                      $~/stop 0{destination.order} of 0{DESTINATIONS.length}
                    </span>
                    {visitedDestinations.includes(destination.id) && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        Visited &middot; {journeyProgress}%
                      </span>
                    )}
                  </div>
                  <h2
                    id="destination-panel-title"
                    className="mt-1 truncate text-lg font-bold text-white sm:text-2xl"
                  >
                    {destination.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-zinc-400 sm:text-sm">
                    {destination.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close destination panel"
                className="shrink-0 rounded-xl border border-zinc-700 bg-zinc-800/80 p-2 text-zinc-300 transition hover:border-orange-500/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            {/* Specialized Destination Panel Body */}
            <div className="flex-1 overscroll-contain overflow-y-auto px-4 py-4 custom-scrollbar sm:px-6 sm:py-6">
              <Suspense
                fallback={
                  <div className="py-12 text-center font-mono text-xs text-zinc-400">
                    Loading section...
                  </div>
                }
              >
                <ActiveContent />
              </Suspense>
            </div>

            {/* Footer Navigation */}
            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 bg-zinc-950/75 px-4 py-3 sm:gap-3 sm:px-6 sm:py-3.5">
              <div className="flex items-center gap-2">
                {prevDestination && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.click();
                      jumpToDestination(prevDestination.id, true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-xs font-semibold text-zinc-200 transition hover:border-orange-500/60 hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {prevDestination.shortLabel}
                  </button>
                )}
                {nextDestination && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.click();
                      jumpToDestination(nextDestination.id, true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-xs font-semibold text-zinc-200 transition hover:border-orange-500/60 hover:text-white"
                  >
                    {nextDestination.shortLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-4 py-2 font-mono text-xs font-semibold text-white shadow-md shadow-orange-500/20 transition hover:opacity-95"
              >
                Resume Walk (Esc)
              </button>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
