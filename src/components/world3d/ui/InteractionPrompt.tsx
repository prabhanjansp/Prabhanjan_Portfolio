import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { DESTINATION_MAP } from '@/data/world';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useShouldShowTouchControls } from '@/hooks';

export function InteractionPrompt() {
  const showTouch = useShouldShowTouchControls();
  const nearbyDestinationId = usePortfolioStore(
    (state) => state.nearbyDestinationId,
  );
  const isPanelOpen = usePortfolioStore((state) => state.isPanelOpen);
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const openPanel = usePortfolioStore((state) => state.openPanel);

  const destination = nearbyDestinationId
    ? DESTINATION_MAP[nearbyDestinationId]
    : null;

  const visible = Boolean(destination && !isPanelOpen && !isPaused && !showTouch);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-16 z-20 flex justify-center px-4 sm:bottom-20">
      <AnimatePresence>
        {visible && destination && (
          <motion.button
            key={destination.id}
            type="button"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={() => openPanel(destination.id)}
            className="pointer-events-auto group flex max-w-full items-center gap-3 rounded-2xl border border-zinc-700/80 bg-zinc-950/85 px-4 py-3 text-left shadow-2xl backdrop-blur-md transition hover:border-orange-500/70 hover:bg-zinc-900"
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold text-zinc-950 shadow-sm"
              style={{ backgroundColor: destination.themeColor }}
            >
              0{destination.order}
            </span>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                <span className="truncate">{destination.title}</span>
              </div>
              <p className="truncate font-mono text-[11px] text-zinc-300">
                Press{' '}
                <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-orange-300">
                  E
                </kbd>{' '}
                or{' '}
                <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-orange-300">
                  Enter
                </kbd>{' '}
                or click to explore
              </p>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
