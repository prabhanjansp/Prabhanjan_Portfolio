import { AnimatePresence, motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { DEVELOPER_PROFILE } from '@/data/world';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export function LoadingScreen() {
  const isLoaded = usePortfolioStore((state) => state.isLoaded);
  const loadingProgress = usePortfolioStore((state) => state.loadingProgress);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="world-loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 px-6 text-center"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="flex max-w-sm flex-col items-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/30 bg-orange-500/10 text-orange-400 shadow-lg shadow-orange-500/15">
              <Compass className="h-7 w-7 animate-spin" style={{ animationDuration: '4s' }} />
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 font-mono text-[11px] text-zinc-300">
              <span className="text-emerald-400">$~/</span>
              <span>Prabhanjan</span>
              <span className="rounded bg-orange-500/20 px-1.5 py-0.5 text-[10px] text-orange-300">
                3D
              </span>
            </div>

            <h2 className="mt-3 text-lg font-bold tracking-tight text-white sm:text-xl">
              Walk Through My Developer Journey
            </h2>
            <p className="mt-1 font-mono text-xs text-zinc-400">
              {DEVELOPER_PROFILE.name} &middot; Preparing 3D World
            </p>

            <div className="mt-6 h-1.5 w-64 max-w-full overflow-hidden rounded-full bg-zinc-800">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-orange-500 via-rose-500 to-indigo-500"
                initial={{ width: '15%' }}
                animate={{ width: `${Math.max(20, loadingProgress)}%` }}
                transition={{ duration: 0.25 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
