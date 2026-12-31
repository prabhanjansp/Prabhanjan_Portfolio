import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useDeviceClass, useIsTouchDevice } from './useMediaQuery';

export function useShouldShowTouchControls(): boolean {
  const deviceClass = useDeviceClass();
  const isTouch = useIsTouchDevice();
  const pref = usePortfolioStore((state) => state.touchControlsPreference);

  if (pref === 'on') return true;
  if (pref === 'off') return false;
  return deviceClass !== 'desktop' || isTouch;
}
