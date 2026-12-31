import { useEffect, useState } from 'react';
import type { WebGLCapabilitiesReport } from '@/types';

function detectWebGLCapabilities(): WebGLCapabilitiesReport {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      supported: false,
      version: 'none',
      renderer: null,
      reason: 'Browser DOM is unavailable.',
    };
  }

  const canvas = document.createElement('canvas');

  try {
    const gl2 = canvas.getContext('webgl2', {
      failIfMajorPerformanceCaveat: false,
    });
    if (gl2) {
      const debugInfo = gl2.getExtension('WEBGL_debug_renderer_info');
      const renderer = debugInfo
        ? String(gl2.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL))
        : 'WebGL2 Context';
      return {
        supported: true,
        version: 'webgl2',
        renderer,
        reason: null,
      };
    }

    const gl1 =
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ??
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

    if (gl1) {
      const debugInfo = gl1.getExtension('WEBGL_debug_renderer_info');
      const renderer = debugInfo
        ? String(gl1.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL))
        : 'WebGL1 Context';
      return {
        supported: true,
        version: 'webgl1',
        renderer,
        reason: null,
      };
    }

    return {
      supported: false,
      version: 'none',
      renderer: null,
      reason: 'WebGL context creation returned null on this browser or GPU.',
    };
  } catch (err) {
    return {
      supported: false,
      version: 'none',
      renderer: null,
      reason: err instanceof Error ? err.message : 'Unknown WebGL detection error.',
    };
  }
}

export function useWebGLSupport(): WebGLCapabilitiesReport {
  const [report, setReport] = useState<WebGLCapabilitiesReport>(() =>
    detectWebGLCapabilities(),
  );

  useEffect(() => {
    setReport(detectWebGLCapabilities());
  }, []);

  return report;
}
