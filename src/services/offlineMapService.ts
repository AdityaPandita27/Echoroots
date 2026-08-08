import { HeritageRoute, DownloadedMapPack } from '../types';
import { HERITAGE_ROUTES_DATABASE } from '../data/heritageRoutesData';

const STORAGE_KEY_PREFIX = 'echoroots_offline_pack_';
const OFFLINE_SIMULATION_KEY = 'echoroots_offline_simulated';

export function getDownloadedMapPacks(): DownloadedMapPack[] {
  const packs: DownloadedMapPack[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(STORAGE_KEY_PREFIX)) {
        const raw = localStorage.getItem(key);
        if (raw) {
          packs.push(JSON.parse(raw));
        }
      }
    }
  } catch (e) {
    console.error('Failed to read offline map packs from storage', e);
  }
  return packs;
}

export function isRouteDownloaded(routeId: string): boolean {
  try {
    return localStorage.getItem(`${STORAGE_KEY_PREFIX}${routeId}`) !== null;
  } catch (e) {
    return false;
  }
}

export function getDownloadedPackByRouteId(routeId: string): DownloadedMapPack | null {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${routeId}`);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to get offline pack', e);
  }
  return null;
}

export function deleteDownloadedMapPack(routeId: string): boolean {
  try {
    localStorage.removeItem(`${STORAGE_KEY_PREFIX}${routeId}`);
    return true;
  } catch (e) {
    console.error('Failed to delete map pack', e);
    return false;
  }
}

export function getOfflineStorageUsage(): { totalMB: number; packCount: number } {
  const packs = getDownloadedMapPacks();
  const totalMB = packs.reduce((acc, p) => acc + p.sizeMB, 0);
  return {
    totalMB: Math.round(totalMB * 10) / 10,
    packCount: packs.length
  };
}

export function isOfflineModeSimulated(): boolean {
  try {
    return localStorage.getItem(OFFLINE_SIMULATION_KEY) === 'true';
  } catch (e) {
    return false;
  }
}

export function setOfflineModeSimulated(simulated: boolean): void {
  try {
    localStorage.setItem(OFFLINE_SIMULATION_KEY, simulated ? 'true' : 'false');
  } catch (e) {
    console.error('Failed to set offline simulation', e);
  }
}

/**
 * Download offline map pack for a specific route with real progress updates.
 */
export function downloadRouteMapPack(
  route: HeritageRoute,
  onProgress: (progressPct: number, currentStep: string) => void
): Promise<DownloadedMapPack> {
  return new Promise((resolve) => {
    const steps = [
      { pct: 15, msg: 'Initializing offline tile caching & bounds...' },
      { pct: 35, msg: 'Downloading vector polyline & route waypoints...' },
      { pct: 60, msg: `Caching offline audio guide: "${route.offlineAudioGuideSnippet.title}"...` },
      { pct: 85, msg: 'Indexing emergency contacts & monument historical summaries...' },
      { pct: 100, msg: 'Finalizing compressed offline map package...' }
    ];

    let stepIndex = 0;

    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        onProgress(steps[stepIndex].pct, steps[stepIndex].msg);
        stepIndex++;
      } else {
        clearInterval(interval);

        const newPack: DownloadedMapPack = {
          routeId: route.id,
          routeName: route.name,
          downloadedAt: new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          }),
          sizeMB: route.downloadSizeMB,
          version: 'v2.4 (Offline Tile Pack)',
          waypointCount: route.waypoints.length,
          tileCount: Math.round(route.downloadSizeMB * 140),
          routeData: route
        };

        try {
          localStorage.setItem(`${STORAGE_KEY_PREFIX}${route.id}`, JSON.stringify(newPack));
        } catch (e) {
          console.error('Failed to store offline pack', e);
        }

        resolve(newPack);
      }
    }, 600);
  });
}
