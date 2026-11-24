import React, { useState, useEffect, useRef, useMemo } from 'react';
import { HeritageRoute, DownloadedMapPack, RouteWaypoint, LanguageCode } from '../../types';
import {
  HERITAGE_ROUTES_DATABASE,
  getLocalizedRoute,
  getRegionLabel,
  getOfflineUIString,
  getDownloadStepText
} from '../../data/heritageRoutesData';
import { useTranslation } from '../../hooks/useTranslation';
import { ImageWithFallback } from '../common/ImageWithFallback';
import {
  getDownloadedMapPacks,
  isRouteDownloaded,
  deleteDownloadedMapPack,
  downloadRouteMapPack,
  getOfflineStorageUsage,
  isOfflineModeSimulated,
  setOfflineModeSimulated
} from '../../services/offlineMapService';

interface OfflineRoutesViewProps {
  onSelectMonumentById?: (monumentId: string) => void;
  initialRouteId?: string;
  language?: LanguageCode;
}

export const OfflineRoutesView: React.FC<OfflineRoutesViewProps> = ({
  onSelectMonumentById,
  initialRouteId,
  language = 'en'
}) => {
  const [downloadedPacks, setDownloadedPacks] = useState<DownloadedMapPack[]>([]);
  const [isOfflineSimulated, setIsOfflineSimulated] = useState<boolean>(false);
  const [selectedRegion, setSelectedRegion] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const t = useTranslation(language);
  
  // Download Modal State
  const [downloadingRoute, setDownloadingRoute] = useState<HeritageRoute | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [downloadStepMsg, setDownloadStepMsg] = useState<string>('');

  // Active Map Pack Viewer State
  const [activeRouteMap, setActiveRouteMap] = useState<HeritageRoute | null>(null);
  const [selectedWaypoint, setSelectedWaypoint] = useState<RouteWaypoint | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [showPrintablePass, setShowPrintablePass] = useState<boolean>(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<any>(null);

  // Derived localized active route
  const locActiveRoute = useMemo(() => {
    return activeRouteMap ? getLocalizedRoute(activeRouteMap, language) : null;
  }, [activeRouteMap, language]);

  // Derived localized downloading route
  const locDownloadingRoute = useMemo(() => {
    return downloadingRoute ? getLocalizedRoute(downloadingRoute, language) : null;
  }, [downloadingRoute, language]);

  // Derived localized selected waypoint
  const locSelectedWaypoint = useMemo(() => {
    if (!selectedWaypoint || !locActiveRoute) return null;
    return locActiveRoute.waypoints.find((w) => w.id === selectedWaypoint.id) || selectedWaypoint;
  }, [selectedWaypoint, locActiveRoute]);

  // Derived all localized routes
  const localizedRoutes = useMemo(() => {
    return HERITAGE_ROUTES_DATABASE.map((route) => getLocalizedRoute(route, language));
  }, [language]);

  // Load storage & state on mount
  useEffect(() => {
    refreshDownloadedPacks();
    setIsOfflineSimulated(isOfflineModeSimulated());

    if (initialRouteId) {
      const found = HERITAGE_ROUTES_DATABASE.find((r) => r.id === initialRouteId);
      if (found) {
        setActiveRouteMap(found);
      }
    }
  }, [initialRouteId]);

  const refreshDownloadedPacks = () => {
    setDownloadedPacks(getDownloadedMapPacks());
  };

  const handleToggleOfflineSim = (simulated: boolean) => {
    setIsOfflineSimulated(simulated);
    setOfflineModeSimulated(simulated);
  };

  const handleStartDownload = async (route: HeritageRoute) => {
    setDownloadingRoute(route);
    setDownloadProgress(5);
    setDownloadStepMsg(getDownloadStepText(5, language));

    await downloadRouteMapPack(route, (progress) => {
      setDownloadProgress(progress);
      setDownloadStepMsg(getDownloadStepText(progress, language));
    });

    setTimeout(() => {
      setDownloadingRoute(null);
      refreshDownloadedPacks();
    }, 500);
  };

  const handleDeletePack = (routeId: string) => {
    const confirmPrompt = getOfflineUIString('deleteConfirm', language) || 'Delete this offline map pack from device storage?';
    if (confirm(confirmPrompt)) {
      deleteDownloadedMapPack(routeId);
      refreshDownloadedPacks();
      if (activeRouteMap?.id === routeId) {
        setActiveRouteMap(null);
      }
    }
  };

  // Filter routes: matches both canonical English fields and localized strings
  const filteredRoutes = useMemo(() => {
    return localizedRoutes.filter((locRoute, idx) => {
      const originalRoute = HERITAGE_ROUTES_DATABASE[idx];
      const matchesRegion =
        selectedRegion === 'ALL' ||
        originalRoute.region === selectedRegion ||
        locRoute.region === selectedRegion;

      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesRegion;

      const matchesQuery =
        locRoute.name.toLowerCase().includes(q) ||
        locRoute.subtitle.toLowerCase().includes(q) ||
        locRoute.description.toLowerCase().includes(q) ||
        locRoute.waypoints.some(
          (wp) => wp.name.toLowerCase().includes(q) || wp.description.toLowerCase().includes(q)
        ) ||
        originalRoute.name.toLowerCase().includes(q) ||
        originalRoute.subtitle.toLowerCase().includes(q) ||
        originalRoute.description.toLowerCase().includes(q);

      return matchesRegion && matchesQuery;
    });
  }, [localizedRoutes, selectedRegion, searchQuery]);

  const storageUsage = getOfflineStorageUsage();

  // Initialize Leaflet Map for Active Route
  useEffect(() => {
    if (!locActiveRoute || typeof window === 'undefined') return;

    const loadLeafletMapForRoute = async () => {
      if (!(window as any).L) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);

        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
          script.onload = resolve;
          document.head.appendChild(script);
        });
      }

      const L = (window as any).L;
      if (!L || !mapContainerRef.current) return;

      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
      }

      // Calculate Map Center based on first waypoint
      const firstWp = locActiveRoute.waypoints[0]?.coordinates || { lat: 20.5937, lng: 78.9629 };
      const map = L.map(mapContainerRef.current, {
        center: [firstWp.lat, firstWp.lng],
        zoom: 7,
        zoomControl: true
      });
      leafletMapRef.current = map;

      // OpenStreetMap Map Tiles
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
        maxZoom: 19
      }).addTo(map);

      // Draw Polyline for Route
      const polyline = L.polyline(locActiveRoute.routePathCoordinates, {
        color: '#C46A4A',
        weight: 5,
        opacity: 0.9,
        dashArray: '10, 10'
      }).addTo(map);

      map.fitBounds(polyline.getBounds(), { padding: [40, 40] });

      // Add Numbered Markers for Waypoints
      locActiveRoute.waypoints.forEach((wp, idx) => {
        const isStart = wp.type === 'start';
        const isEnd = wp.type === 'end';
        const markerBg = isStart ? '#7A9E7E' : isEnd ? '#ef4444' : '#C46A4A';

        const customIcon = L.divIcon({
          className: 'custom-waypoint-marker',
          html: `<div style="
            width: 28px;
            height: 28px;
            background: ${markerBg};
            color: #ffffff;
            font-weight: bold;
            font-size: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px solid #2C2420;
            border-radius: 50%;
            box-shadow: 0 0 15px ${markerBg};
            cursor: pointer;
          ">${idx + 1}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });

        const marker = L.marker([wp.coordinates.lat, wp.coordinates.lng], {
          icon: customIcon
        }).addTo(map);

        marker.on('click', () => {
          setSelectedWaypoint(wp);
        });
      });
    };

    loadLeafletMapForRoute();
  }, [locActiveRoute]);

  const stopsLabel = getOfflineUIString('stops', language) || 'Stops';
  const packsLabel = getOfflineUIString('packs', language) || 'Packs';
  const narratorLabel = getOfflineUIString('narrator', language) || 'Narrator';
  const stopDurationLabel = getOfflineUIString('stopDuration', language) || 'Stop';
  const monumentSpecsLabel = getOfflineUIString('monumentSpecs', language) || 'Monument Specs';
  const indiaLabel = getOfflineUIString('india', language) || 'INDIA';
  const simulatedOfflineDesc = getOfflineUIString('simulatedOfflineDesc', language) ||
    'Network connectivity is simulated as lost. Only locally downloaded map packs will render routes & audio.';

  return (
    <div className="space-y-8 pb-16">
      {/* HEADER BAR */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 p-6 sm:p-8 rounded-[2.5rem] bg-[#FAF8F4]/90 dark:bg-[#2C2420]/85 border border-[#C46A4A]/20 backdrop-blur-2xl shadow-lg">
        <div>
          <div className="er-badge er-badge-terracotta mb-2">
            <span>📥</span>
            <span>{t['offlineDataCenter'] || 'OFFLINE HERITAGE MAP DATA CENTER'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2C2420] dark:text-[#F5EDE4]">
            {t['downloadableRouteMapsTitle'] || 'Downloadable Heritage Route Maps'}
          </h1>
          <p className="text-xs sm:text-sm opacity-80 mt-1 max-w-xl leading-relaxed">
            {t['downloadableRouteMapsSubtitle'] || 'Save vector map tiles, offline turn-by-turn waypoints, historical audio guides, and emergency contacts directly to your device for zero-connectivity travels.'}
          </p>
        </div>

        {/* STORAGE & OFFLINE TOGGLE DASHBOARD */}
        <div className="w-full lg:w-auto flex flex-wrap sm:flex-nowrap items-center gap-4 p-4 rounded-3xl bg-[#C46A4A]/10 border border-[#C46A4A]/25">
          <div className="pr-4 border-r border-[#C46A4A]/20">
            <div className="text-[10px] text-[#C46A4A] uppercase font-bold">{t['localCacheStorage'] || 'LOCAL CACHE STORAGE'}</div>
            <div className="text-base font-bold">
              {storageUsage.totalMB} MB <span className="text-xs text-[#C46A4A] font-bold">({storageUsage.packCount} {packsLabel})</span>
            </div>
          </div>

          {/* SIMULATED OFFLINE TOGGLE */}
          <div className="flex items-center gap-3 pl-2">
            <div className="text-right">
              <div className="text-xs font-bold">{t['simulateOffline'] || 'Simulate Offline'}</div>
              <div className="text-[9px] opacity-60">{t['disconnectNetwork'] || 'Disconnect network'}</div>
            </div>
            <button
              onClick={() => handleToggleOfflineSim(!isOfflineSimulated)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                isOfflineSimulated ? 'bg-rose-500' : 'bg-[#C46A4A]/30 border border-[#C46A4A]/50'
              }`}
              title={t['toggleSimulatedOfflineTooltip'] || 'Toggle Simulated Offline Mode'}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                  isOfflineSimulated ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* OFFLINE SIMULATION BANNER */}
      {isOfflineSimulated && (
        <div className="p-4 rounded-3xl bg-rose-500/15 border border-rose-500/40 text-rose-600 dark:text-rose-300 text-xs flex items-center justify-between shadow-lg animate-pulse">
          <div className="flex items-center gap-3">
            <span className="text-lg">⚡</span>
            <div>
              <span className="font-bold uppercase">{t['simulatedOfflineActive'] || 'SIMULATED OFFLINE MODE ACTIVE'}</span> — {simulatedOfflineDesc}
            </div>
          </div>
          <button
            onClick={() => handleToggleOfflineSim(false)}
            className="px-4 py-1.5 rounded-full bg-rose-500 text-white text-[10px] font-bold uppercase hover:bg-rose-600 cursor-pointer"
          >
            {t['goOnline'] || 'Go Online'}
          </button>
        </div>
      )}

      {/* ACTIVE ROUTE MAP EXPLORER */}
      {locActiveRoute && (
        <div className="rounded-[2.5rem] bg-[#FAF8F4]/95 dark:bg-[#1E1B18]/95 border-2 border-[#C46A4A] overflow-hidden shadow-2xl animate-fade-in space-y-4 p-6 sm:p-8">
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-[#C46A4A]/20">
            <div>
              <div className="inline-flex items-center gap-2 text-xs text-[#C46A4A] uppercase font-bold">
                <span>📍 {t['offlineRouteMap'] || 'OFFLINE ROUTE MAP'}</span>
                <span>• {locActiveRoute.totalDistanceKm} KM</span>
                <span>• {locActiveRoute.estimatedDuration}</span>
              </div>
              <h2 className="text-2xl font-bold text-[#2C2420] dark:text-[#F5EDE4]">{locActiveRoute.name}</h2>
              <p className="text-xs text-[#C46A4A] font-semibold">{locActiveRoute.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setShowPrintablePass(!showPrintablePass)}
                className="er-pill-btn-secondary"
              >
                🖨️ {t['printableRoutePass'] || 'Printable Route Pass'}
              </button>
              <button
                onClick={() => {
                  setActiveRouteMap(null);
                  setSelectedWaypoint(null);
                }}
                className="px-4 py-2.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-500 text-xs font-semibold hover:bg-rose-500 hover:text-white transition-all cursor-pointer"
              >
                ✕ {t['closeMapView'] || 'Close Map View'}
              </button>
            </div>
          </div>

          {/* Map & Waypoints Container */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map Canvas */}
            <div className="lg:col-span-2 relative rounded-3xl border border-[#C46A4A]/20 overflow-hidden h-[500px] shadow-inner">
              <div ref={mapContainerRef} className="w-full h-full z-10" />

              {/* Waypoint Clicked Popup */}
              {locSelectedWaypoint && (
                <div className="absolute top-4 left-4 z-20 w-80 p-4 rounded-3xl bg-[#FAF8F4]/95 dark:bg-[#1E1B18]/95 border-2 border-[#C46A4A] shadow-2xl text-[#2C2420] dark:text-[#F5EDE4] space-y-2 animate-fade-in">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-[#C46A4A] uppercase font-bold">
                      {t['waypointDetails'] || 'WAYPOINT DETAILS'}
                    </span>
                    <button
                      onClick={() => setSelectedWaypoint(null)}
                      className="text-xs opacity-60 hover:opacity-100 cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  <h4 className="text-base font-bold">{locSelectedWaypoint.name}</h4>
                  <p className="text-xs opacity-80 leading-relaxed">{locSelectedWaypoint.description}</p>
                  
                  <div className="pt-2 border-t border-[#C46A4A]/20 flex justify-between items-center text-[10px]">
                    <span className="text-[#C46A4A] font-bold">⏱️ {stopDurationLabel}: {locSelectedWaypoint.recommendedStopDuration}</span>
                    {locSelectedWaypoint.monumentId && onSelectMonumentById && (
                      <button
                        onClick={() => onSelectMonumentById(locSelectedWaypoint.monumentId!)}
                        className="er-pill-btn text-[10px]"
                      >
                        {monumentSpecsLabel} →
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Waypoints List & Audio Sidebar */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-none">
              {/* Offline Audio Guide Snippet */}
              <div className="p-4 rounded-3xl bg-[#C46A4A]/10 border border-[#C46A4A]/25 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-[#C46A4A] uppercase font-bold flex items-center gap-1.5">
                    <span>🎧</span>
                    <span>{t['offlineVoiceBriefing'] || 'OFFLINE VOICE BRIEFING'}</span>
                  </div>
                  <span className="text-[10px] opacity-60">
                    {locActiveRoute.offlineAudioGuideSnippet.duration}
                  </span>
                </div>
                <div className="text-sm font-bold">
                  {locActiveRoute.offlineAudioGuideSnippet.title}
                </div>
                <div className="text-[10px] opacity-70">
                  {narratorLabel}: {locActiveRoute.offlineAudioGuideSnippet.narrator}
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                    className="flex-1 er-pill-btn justify-center text-xs"
                  >
                    <span>{isPlayingAudio ? (t['pauseVoiceGuide'] || 'Pause Voice Guide') : (t['playOfflineBriefing'] || 'Play Offline Briefing')}</span>
                  </button>
                  <button
                    onClick={() => setShowTranscript(!showTranscript)}
                    className="px-3.5 py-2.5 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/30 text-xs font-semibold hover:bg-[#C46A4A] hover:text-white cursor-pointer"
                  >
                    📜 {t['textBtn'] || 'Text'}
                  </button>
                </div>

                {isPlayingAudio && (
                  <div className="p-3 rounded-2xl bg-[#C46A4A]/20 border border-[#C46A4A]/40 text-xs text-[#C46A4A] font-semibold animate-pulse flex items-center justify-between">
                    <span>{t['playingCachedAudio'] || 'Playing cached audio file...'}</span>
                    <span>🔊 0:42 / {locActiveRoute.offlineAudioGuideSnippet.duration}</span>
                  </div>
                )}

                {showTranscript && (
                  <div className="p-3 rounded-2xl bg-[#C46A4A]/10 border border-[#C46A4A]/20 text-xs italic leading-relaxed">
                    "{locActiveRoute.offlineAudioGuideSnippet.transcript}"
                  </div>
                )}
              </div>

              {/* Waypoints Step-by-Step */}
              <div className="space-y-2">
                <div className="text-xs text-[#C46A4A] uppercase font-bold">
                  {t['stepByStepWaypoints'] || 'STEP-BY-STEP WAYPOINTS'} ({locActiveRoute.waypoints.length})
                </div>
                {locActiveRoute.waypoints.map((wp, idx) => (
                  <div
                    key={wp.id}
                    onClick={() => setSelectedWaypoint(wp)}
                    className={`p-4 rounded-3xl border transition-all cursor-pointer ${
                      locSelectedWaypoint?.id === wp.id
                        ? 'bg-[#C46A4A]/20 border-[#C46A4A] shadow-md scale-[1.01]'
                        : 'bg-[#C46A4A]/5 border-[#C46A4A]/15 hover:border-[#C46A4A]/40'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold truncate">
                          {wp.name}
                        </div>
                        <div className="text-[10px] opacity-70 line-clamp-2 mt-0.5 leading-snug">
                          {wp.description}
                        </div>
                        <div className="text-[10px] text-[#C46A4A] font-semibold mt-1">
                          💡 {wp.tips}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Emergency Contacts Card */}
              <div className="p-4 rounded-3xl bg-rose-500/10 border border-rose-500/30 space-y-2">
                <div className="text-xs text-rose-500 uppercase font-bold flex items-center gap-1.5">
                  <span>🚨</span>
                  <span>{t['offlineEmergencyContacts'] || 'OFFLINE EMERGENCY CONTACTS'}</span>
                </div>
                <div className="space-y-1.5">
                  {locActiveRoute.offlineEmergencyContacts.map((c, i) => (
                    <div key={i} className="flex justify-between items-center text-xs">
                      <span className="opacity-80 truncate pr-2">{c.title}:</span>
                      <a href={`tel:${c.number}`} className="text-[#C46A4A] font-bold hover:underline shrink-0">
                        {c.number}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FILTER & SEARCH BAR */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 rounded-3xl bg-[#FAF8F4]/90 dark:bg-[#1E1B18]/85 border border-[#C46A4A]/20 backdrop-blur-xl">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          {['ALL', 'North', 'South', 'West', 'East', 'Central'].map((reg) => (
            <button
              key={reg}
              onClick={() => setSelectedRegion(reg)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                selectedRegion === reg
                  ? 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold shadow-md'
                  : 'bg-[#C46A4A]/10 text-[#2C2420] dark:text-[#F5EDE4] hover:bg-[#C46A4A]/20 border border-[#C46A4A]/20'
              }`}
            >
              {reg === 'ALL'
                ? `🌍 ${t['allRegions'] || 'ALL REGIONS'}`
                : getRegionLabel(reg, language)}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder={t['searchRoutesPlaceholder'] || 'Search routes by monument or city...'}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:w-72 px-5 py-2.5 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/25 text-xs text-[#2C2420] dark:text-[#F5EDE4] placeholder-[#2C2420]/50 dark:placeholder-[#F5EDE4]/40 focus:outline-none focus:border-[#C46A4A]"
        />
      </div>

      {/* HERITAGE ROUTES CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRoutes.map((route) => {
          const downloaded = isRouteDownloaded(route.id);

          return (
            <div
              key={route.id}
              className="group rounded-[2rem] bg-[#FAF8F4]/90 dark:bg-[#1E1B18]/85 border border-[#C46A4A]/20 text-[#2C2420] dark:text-[#F5EDE4] backdrop-blur-2xl overflow-hidden shadow-md hover:shadow-2xl hover:border-[#C46A4A] transition-all duration-300 flex flex-col"
            >
              {/* Cover Image Banner */}
              <div className="relative h-48 w-full overflow-hidden">
                <ImageWithFallback
                  src={route.coverImage}
                  alt={route.name}
                  monumentName={route.name}
                  fallbackSrc={
                    route.id === 'golden-triangle'
                      ? '/images/humayuns_tomb.jpg'
                      : route.id === 'desert-forts'
                      ? '/images/hawa_mahal.jpg'
                      : undefined
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Region & Size Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/60 border border-[#C46A4A]/30 text-[#D4845E] text-[10px] uppercase font-bold backdrop-blur-md">
                    {route.region} {indiaLabel}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-black/60 border border-[#7A9E7E]/30 text-[#7A9E7E] text-[10px] font-bold backdrop-blur-md">
                    💾 {route.downloadSizeMB} MB
                  </span>
                </div>

                {downloaded && (
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#C46A4A] text-white text-[10px] font-bold shadow-lg flex items-center gap-1">
                    <span>✓ {t['downloadedBadge'] || 'DOWNLOADED'}</span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-[#2C2420] dark:text-[#F5EDE4] group-hover:text-[#C46A4A] transition-colors">
                    {route.name}
                  </h3>
                  <div className="text-xs text-[#C46A4A] mt-1 font-semibold">{route.subtitle}</div>
                  <p className="text-xs opacity-80 line-clamp-3 mt-2 leading-relaxed">
                    {route.description}
                  </p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#C46A4A]/20 text-center">
                  <div>
                    <div className="text-[10px] opacity-60">{t['distanceLabel'] || 'DISTANCE'}</div>
                    <div className="text-xs font-bold text-[#C46A4A]">{route.totalDistanceKm} KM</div>
                  </div>
                  <div>
                    <div className="text-[10px] opacity-60">{t['durationLabel'] || 'DURATION'}</div>
                    <div className="text-xs font-bold">{route.estimatedDuration}</div>
                  </div>
                  <div>
                    <div className="text-[10px] opacity-60">{t['waypointsLabel'] || 'WAYPOINTS'}</div>
                    <div className="text-xs font-bold text-[#7A9E7E]">{route.waypoints.length} {stopsLabel}</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-1">
                  {downloaded ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setActiveRouteMap(route)}
                        className="flex-1 er-pill-btn justify-center text-xs"
                      >
                        <span>🗺️ {t['viewOfflineMapBtn'] || 'View Offline Map'}</span>
                      </button>
                      <button
                        onClick={() => handleDeletePack(route.id)}
                        className="p-2.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-500 text-xs hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                        title={t['deleteDownloadedPackTooltip'] || 'Delete Downloaded Pack'}
                      >
                        🗑️
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleStartDownload(route)}
                      className="w-full er-pill-btn justify-center text-xs"
                    >
                      <span>📥 {t['downloadOfflinePackBtn'] || 'Download Offline Pack'} ({route.downloadSizeMB} MB)</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* DOWNLOADING PROGRESS MODAL */}
      {locDownloadingRoute && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-md p-6 rounded-3xl bg-[#FAF8F4] dark:bg-[#1E1B18] border-2 border-[#C46A4A] shadow-2xl text-[#2C2420] dark:text-[#F5EDE4] space-y-5 text-center">
            <div className="w-14 h-14 rounded-full bg-[#C46A4A]/20 border border-[#C46A4A] text-[#C46A4A] flex items-center justify-center text-2xl mx-auto animate-bounce">
              📥
            </div>

            <div>
              <h3 className="text-lg font-bold">
                {t['downloadingOfflineMapPack'] || 'Downloading Offline Map Pack'}
              </h3>
              <p className="text-xs font-semibold text-[#C46A4A] mt-1">{locDownloadingRoute.name}</p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="w-full h-3 rounded-full bg-[#C46A4A]/20 border border-[#C46A4A]/30 overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#C46A4A] to-[#D4845E] transition-all duration-300"
                  style={{ width: `${downloadProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] opacity-80">
                <span>{downloadStepMsg || getDownloadStepText(downloadProgress, language)}</span>
                <span className="font-bold text-[#C46A4A]">{downloadProgress}%</span>
              </div>
            </div>

            <div className="text-[10px] opacity-60 italic">
              {t['savingVectorTilesMsg'] || 'Saving vector tiles, waypoint audio guides, and emergency numbers to browser storage...'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
