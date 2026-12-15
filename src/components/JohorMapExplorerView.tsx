import { useMemo, useState } from 'react';
import { AUDIENCE_FILTER_OPTIONS, CorridorLocation } from '../data/johorLocations';
import { BillboardImage } from './BillboardImage';

interface JohorMapExplorerViewProps {
  locations: CorridorLocation[];
  selectedIds: string[];
  focusedLocationId: string;
  onFocusLocation: (locationId: string) => void;
  onToggleSelected: (locationId: string) => void;
  onOpenReport: () => void;
}

export function JohorMapExplorerView({
  locations,
  selectedIds,
  focusedLocationId,
  onFocusLocation,
  onToggleSelected,
  onOpenReport,
}: JohorMapExplorerViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [audienceFilter, setAudienceFilter] = useState<string>('all');
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const filteredLocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return locations.filter((loc) => {
      const matchesAudience =
        audienceFilter === 'all' || loc.audienceFilterKeys.includes(audienceFilter);
      if (!matchesAudience) return false;
      if (!q) return true;
      return (
        loc.screenName.toLowerCase().includes(q) ||
        loc.corridorFull.toLowerCase().includes(q) ||
        loc.branchName.toLowerCase().includes(q) ||
        loc.tableAudienceSummary.toLowerCase().includes(q)
      );
    });
  }, [locations, searchQuery, audienceFilter]);

  const focusedLocation = useMemo(
    () =>
      locations.find((loc) => loc.id === focusedLocationId) ||
      filteredLocations[0] ||
      locations[0],
    [locations, filteredLocations, focusedLocationId]
  );

  const handleZoomIn = () => setZoomLevel((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <div className="flex-1 flex flex-col lg:grid lg:grid-cols-[1fr_420px] min-h-[calc(100vh-4rem)] bg-light-surface">
      {/* Interactive Corridor Map Canvas */}
      <section
        aria-label="Peta Koridor Strategik Johor Bahru"
        className="relative bg-map-canvas border-b lg:border-b-0 lg:border-r border-light-outline-variant min-h-[420px] lg:min-h-full overflow-hidden flex flex-col"
      >
        {/* Map Top Bar: Quick Filter & Legend */}
        <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
          <div className="pointer-events-auto bg-light-surface-container-lowest/95 backdrop-blur-xs border border-light-outline-variant rounded-md px-3.5 py-2 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-bigtree-green inline-block" aria-hidden="true" />
              <span className="font-body text-label-md text-light-on-surface">
                Skrin BigTree
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-bsn-teal inline-block" aria-hidden="true" />
              <span className="font-body text-label-md text-light-on-surface">
                Cawangan BSN
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span
                className="w-5 border-t-2 border-dashed border-bsn-teal inline-block"
                aria-hidden="true"
              />
              <span className="font-body text-label-md text-light-on-surface-variant">
                Laluan Komuter Terhubung
              </span>
            </div>
          </div>

          {/* Map Zoom Controls */}
          <div className="pointer-events-auto flex items-center bg-light-surface-container-lowest/95 backdrop-blur-xs border border-light-outline-variant rounded-md overflow-hidden">
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Zum masuk peta"
              className="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150 border-r border-light-outline-variant"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add
              </span>
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Zum keluar peta"
              className="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150 border-r border-light-outline-variant"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                remove
              </span>
            </button>
            <button
              type="button"
              onClick={handleResetZoom}
              aria-label="Set semula paparan peta"
              className="px-3 h-9 flex items-center gap-1 text-light-on-surface-variant hover:bg-light-surface-container-low font-mono text-mono-sm transition-colors duration-150"
            >
              <span>{Math.round(zoomLevel * 100)}%</span>
            </button>
          </div>
        </div>

        {/* SVG Geospatial Canvas */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden">
          <svg
            viewBox="0 0 960 620"
            className="w-full h-full max-h-[680px] lg:max-h-none select-none transition-transform duration-200 ease-out"
            style={{ transform: `scale(${zoomLevel})` }}
            role="img"
            aria-label="Peta skrin digital BigTree dan cawangan BSN di Johor Bahru"
          >
            {/* Base Map Canvas */}
            <rect x="0" y="0" width="960" height="620" fill="#F1F5F9" />

            {/* Subtle Cartographic Grid */}
            <g stroke="#E2E8F0" strokeWidth="1" opacity="0.7">
              <line x1="160" y1="0" x2="160" y2="620" />
              <line x1="320" y1="0" x2="320" y2="620" />
              <line x1="480" y1="0" x2="480" y2="620" />
              <line x1="640" y1="0" x2="640" y2="620" />
              <line x1="800" y1="0" x2="800" y2="620" />
              <line x1="0" y1="124" x2="960" y2="124" />
              <line x1="0" y1="248" x2="960" y2="248" />
              <line x1="0" y1="372" x2="960" y2="372" />
              <line x1="0" y1="496" x2="960" y2="496" />
            </g>

            {/* Parks & Green Reserves (map-park: #E2F2E9) */}
            <g fill="#E2F2E9">
              <path d="M 110 270 Q 175 245 225 280 Q 245 330 190 365 Q 120 355 110 270 Z" />
              <path d="M 320 185 Q 375 160 420 205 Q 405 248 345 245 Z" />
              <path d="M 650 130 Q 740 110 785 168 Q 765 222 680 212 Z" />
              <path d="M 275 385 Q 345 370 380 412 Q 355 445 285 435 Z" />
              <path d="M 700 410 Q 775 390 805 442 Q 770 480 710 465 Z" />
            </g>

            {/* Selat Johor / Straits of Johor (map-water: #DCEEF5) */}
            <path
              d="M 0 465 Q 140 440 280 488 Q 410 532 525 508 Q 685 470 845 502 L 960 485 L 960 620 L 0 620 Z"
              fill="#DCEEF5"
            />
            <path
              d="M 0 465 Q 140 440 280 488 Q 410 532 525 508 Q 685 470 845 502 L 960 485"
              fill="none"
              stroke="#B8DCEB"
              strokeWidth="2"
            />

            {/* Secondary Urban Roads (map-road: #FFFFFF) */}
            <g fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 80 165 L 360 220 L 600 245 L 880 275" />
              <path d="M 180 340 L 420 330 L 660 350 L 890 365" />
              <path d="M 310 95 L 355 315 L 445 435" />
              <path d="M 520 90 L 548 294 L 468 475" />
              <path d="M 730 140 L 794 336 L 842 440" />
            </g>

            {/* Major Highways & Arteries (map-highway: #CBD5E1) */}
            <g fill="none" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
              {/* Lebuhraya Skudai */}
              <path d="M 75 95 L 196 198 L 285 285 L 430 420" />
              {/* Lebuhraya Tebrau & NSE */}
              <path d="M 720 65 L 622 222 L 548 294 L 452 422" />
              {/* Lebuhraya Pasir Gudang */}
              <path d="M 140 225 L 430 245 L 650 285 L 895 415" />
              {/* EDL Highway */}
              <path d="M 580 110 L 592 315 L 478 485" />
              {/* Tambak Johor (Causeway) */}
              <path d="M 452 422 L 468 500 L 486 600" strokeWidth="13" />
            </g>

            {/* Inner road highlights on highways */}
            <g fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="12 10" opacity="0.65">
              <path d="M 75 95 L 196 198 L 285 285 L 430 420" />
              <path d="M 720 65 L 622 222 L 548 294 L 452 422" />
              <path d="M 140 225 L 430 245 L 650 285 L 895 415" />
              <path d="M 452 422 L 468 500 L 486 600" />
            </g>

            {/* District & Water Labels */}
            <g className="font-body" fill="#64748B" fontSize="11" fontWeight="600" letterSpacing="0.06em">
              <text x="115" y="155">SKUDAI</text>
              <text x="330" y="150">LARKIN</text>
              <text x="640" y="160">TEBRAU · TAMAN PELANGI</text>
              <text x="745" y="295">PASIR GUDANG</text>
              <text x="385" y="388">PUSAT BANDAR JB</text>
              <text x="530" y="555" fill="#4B7B93">SELAT JOHOR</text>
              <text x="498" y="528" fill="#005F6A">TAMBAK JOHOR (JB–SG)</text>
            </g>

            {/* All Route Connections */}
            {locations.map((loc) => {
              const isFocused = loc.id === focusedLocation?.id;
              const isSelected = selectedIds.includes(loc.id);
              const isVisible = filteredLocations.some((f) => f.id === loc.id);
              if (!isVisible) return null;

              const midX = (loc.map.screenX + loc.map.branchX) / 2;
              const midY = (loc.map.screenY + loc.map.branchY) / 2;

              return (
                <g key={loc.id}>
                  {/* Route line between BigTree Screen & BSN Branch */}
                  <polyline
                    points={loc.map.routePoints}
                    fill="none"
                    stroke={isFocused ? '#007A87' : isSelected ? '#00A651' : '#94A3B8'}
                    strokeWidth={isFocused ? 4.5 : 2.5}
                    strokeDasharray={isFocused ? '8 5' : '4 4'}
                    strokeLinecap="round"
                    opacity={isFocused ? 1 : 0.72}
                  />

                  {/* Focused Distance Callout Pill */}
                  {isFocused ? (
                    <g transform={`translate(${midX}, ${midY})`}>
                      <rect
                        x="-46"
                        y="-13"
                        width="92"
                        height="26"
                        rx="13"
                        fill="#FFFFFF"
                        stroke="#007A87"
                        strokeWidth="1.5"
                      />
                      <text
                        x="0"
                        y="4"
                        textAnchor="middle"
                        fill="#005F6A"
                        fontSize="11"
                        fontFamily="Spline Sans Mono, monospace"
                        fontWeight="500"
                      >
                        {loc.distanceLabel}
                      </text>
                    </g>
                  ) : null}

                  {/* BSN Branch Marker */}
                  <g
                    transform={`translate(${loc.map.branchX}, ${loc.map.branchY})`}
                    onClick={() => onFocusLocation(loc.id)}
                    className="cursor-pointer"
                  >
                    {isFocused ? (
                      <circle r="21" fill="#007A87" opacity="0.16" />
                    ) : null}
                    <circle
                      r={isFocused ? 14 : 11}
                      fill="#007A87"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="700"
                    >
                      B
                    </text>
                    <g transform="translate(0, 23)">
                      <rect
                        x="-58"
                        y="-9"
                        width="116"
                        height="18"
                        rx="4"
                        fill="#FFFFFF"
                        fillOpacity="0.92"
                        stroke="#D9E4E7"
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="3.5"
                        textAnchor="middle"
                        fill="#005F6A"
                        fontSize="10"
                        fontWeight="600"
                      >
                        {loc.branchShort}
                      </text>
                    </g>
                  </g>

                  {/* BigTree Digital Screen Marker */}
                  <g
                    transform={`translate(${loc.map.screenX}, ${loc.map.screenY})`}
                    onClick={() => onFocusLocation(loc.id)}
                    className="cursor-pointer"
                  >
                    {isFocused ? (
                      <circle r="24" fill="#00A651" opacity="0.18" />
                    ) : null}
                    <rect
                      x={isFocused ? -15 : -12}
                      y={isFocused ? -15 : -12}
                      width={isFocused ? 30 : 24}
                      height={isFocused ? 30 : 24}
                      rx="8"
                      fill={isSelected ? '#00A651' : '#38485D'}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="700"
                    >
                      {isSelected ? '✓' : 'BT'}
                    </text>
                    <g transform="translate(0, -24)">
                      <rect
                        x="-62"
                        y="-10"
                        width="124"
                        height="20"
                        rx="6"
                        fill={isFocused ? '#0B1C30' : '#FFFFFF'}
                        stroke={isFocused ? '#0B1C30' : '#D9E4E7'}
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="3.5"
                        textAnchor="middle"
                        fill={isFocused ? '#FFFFFF' : '#0B1C30'}
                        fontSize="10.5"
                        fontWeight="600"
                      >
                        {loc.shortName}
                      </text>
                    </g>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Floating Focused Corridor Strip (Bottom Left) */}
        {focusedLocation ? (
          <div className="m-4 lg:absolute lg:bottom-4 lg:left-4 lg:right-4 lg:m-0 bg-light-surface-container-lowest/95 backdrop-blur-xs border border-light-outline-variant rounded-md p-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-sm overflow-hidden shrink-0 bg-light-surface-container-low border border-light-outline-variant">
                <BillboardImage
                  src={focusedLocation.imageUrl}
                  alt={focusedLocation.screenName}
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-headline text-title-sm text-light-on-surface truncate">
                    {focusedLocation.screenName}
                  </p>
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums whitespace-nowrap">
                    {focusedLocation.distanceLabel}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                  {focusedLocation.branchName} · {focusedLocation.corridorFull}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleSelected(focusedLocation.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-body text-label-md transition-colors duration-150 whitespace-nowrap ${
                  selectedIds.includes(focusedLocation.id)
                    ? 'bg-bigtree-green-soft text-light-secondary border border-light-outline-variant hover:bg-light-surface-container-low'
                    : 'bg-light-primary-container text-light-on-primary-container hover:bg-light-primary'
                }`}
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  {selectedIds.includes(focusedLocation.id) ? 'check_circle' : 'add_circle'}
                </span>
                <span>
                  {selectedIds.includes(focusedLocation.id)
                    ? 'Dalam Laporan'
                    : 'Pilih Lokasi'}
                </span>
              </button>
            </div>
          </div>
        ) : null}
      </section>

      {/* Right Panel: Corridor Selector & Details */}
      <aside className="bg-light-surface-container-lowest flex flex-col border-l-0 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto">
        <div className="p-5 border-b border-light-outline-variant flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Senarai Skrin &amp; Cawangan
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Pilih skrin BigTree untuk dimasukkan ke laporan BSN Johor
              </p>
            </div>
            <span className="font-mono text-mono-sm text-light-primary tabular-nums whitespace-nowrap">
              {selectedIds.length}/{locations.length}
            </span>
          </div>

          {/* Search Input */}
          <div className="relative">
            <span
              className="material-symbols-outlined text-title-md text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari skrin, koridor atau cawangan BSN..."
              aria-label="Cari skrin, koridor atau cawangan BSN"
              className="w-full pl-9 pr-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-low text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-bsn-teal focus:bg-light-surface-container-lowest"
            />
          </div>

          {/* Audience Segment Filters */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Tapis mengikut segmen audiens">
            {AUDIENCE_FILTER_OPTIONS.map((opt) => {
              const isActive = audienceFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAudienceFilter(opt.id)}
                  className={`px-2.5 py-1 rounded-md font-body text-label-sm transition-colors duration-150 whitespace-nowrap ${
                    isActive
                      ? 'bg-light-primary-container text-light-on-primary-container'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Corridor Cards List */}
        <div className="flex-1 p-4 flex flex-col gap-3">
          {filteredLocations.length === 0 ? (
            <div className="p-6 rounded-md border border-light-outline-variant bg-light-surface-container-low text-center flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-headline-md text-light-outline" aria-hidden="true">
                search_off
              </span>
              <p className="font-body text-body-md text-light-on-surface">
                Tiada lokasi padan dengan carian anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setAudienceFilter('all');
                }}
                className="text-light-primary font-body text-label-md hover:underline"
              >
                Reset tapisan
              </button>
            </div>
          ) : (
            filteredLocations.map((loc) => {
              const isFocused = loc.id === focusedLocation?.id;
              const isSelected = selectedIds.includes(loc.id);

              return (
                <article
                  key={loc.id}
                  onClick={() => onFocusLocation(loc.id)}
                  className={`rounded-md border p-3.5 transition-colors duration-150 cursor-pointer flex flex-col gap-2.5 ${
                    isFocused
                      ? 'border-bsn-teal bg-bsn-teal-soft/35'
                      : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-body text-label-sm text-light-secondary">
                        {loc.corridorShort}
                      </p>
                      <h3 className="font-headline text-title-md text-light-on-surface truncate">
                        {loc.screenName}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSelected(loc.id);
                      }}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-body text-label-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-bigtree-green-soft text-light-secondary border border-light-outline-variant'
                          : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface'
                      }`}
                    >
                      <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                        {isSelected ? 'check' : 'add'}
                      </span>
                      <span>{isSelected ? 'Dipilih' : 'Pilih'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 bg-light-surface-container-low border border-light-outline-variant rounded-sm px-2.5 py-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="material-symbols-outlined text-body-md text-light-primary shrink-0"
                        aria-hidden="true"
                      >
                        account_balance
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface truncate">
                        {loc.branchName}
                      </span>
                    </div>
                    <span className="font-mono text-mono-sm text-light-primary tabular-nums whitespace-nowrap shrink-0">
                      {loc.distanceLabel}
                    </span>
                  </div>

                  <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
                    {loc.branchNarrative}
                  </p>
                </article>
              );
            })
          )}
        </div>

        {/* Sticky Bottom Report CTA */}
        <div className="p-4 border-t border-light-outline-variant bg-light-surface-container-lowest sticky bottom-0">
          <button
            type="button"
            onClick={onOpenReport}
            className="w-full inline-flex items-center justify-center gap-2 bg-light-primary-container hover:bg-light-primary text-light-on-primary-container font-body text-label-lg px-4 py-2.5 rounded-full transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              description
            </span>
            <span>Jana Laporan Ringkasan ({selectedIds.length} Lokasi)</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
