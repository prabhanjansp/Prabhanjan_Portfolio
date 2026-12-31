import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { DESTINATION_MAP } from '@/data/world';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import type { DestinationId } from '@/types';
import { soundEffects } from '@/utils/sound';

export function DestinationBanner() {
  const nearbyDestinationId = usePortfolioStore(
    (state) => state.nearbyDestinationId,
  );
  const isPanelOpen = usePortfolioStore((state) => state.isPanelOpen);
  const isLoaded = usePortfolioStore((state) => state.isLoaded);

  const [bannerDestId, setBannerDestId] = useState<DestinationId | null>(null);
  const prevIdRef = useRef<DestinationId | null>('welcome');

  useEffect(() => {
    if (!isLoaded) return undefined;

    if (
      nearbyDestinationId &&
      nearbyDestinationId !== prevIdRef.current &&
      !isPanelOpen
    ) {
      prevIdRef.current = nearbyDestinationId;
      setBannerDestId(nearbyDestinationId);
      soundEffects.arriveZone();

      const timer = window.setTimeout(() => {
        setBannerDestId(null);
      }, 2400);

      return () => window.clearTimeout(timer);
    }

    if (!nearbyDestinationId) {
      prevIdRef.current = null;
    }

    return undefined;
  }, [isLoaded, isPanelOpen, nearbyDestinationId]);

  const dest = bannerDestId ? DESTINATION_MAP[bannerDestId] : null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-28 z-20 flex justify-center px-4 sm:top-20">
      <AnimatePresence>
        {dest && !isPanelOpen && (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-2.5 rounded-full border border-zinc-700/80 bg-zinc-950/85 px-4 py-2 font-mono text-xs shadow-xl backdrop-blur-md"
          >
            <MapPin
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: dest.themeColor }}
            />
            <span className="font-semibold text-white">
              Arriving at 0{dest.order} &middot; {dest.title}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
