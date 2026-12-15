import { useMemo } from 'react';
import { AudienceTag, CorridorLocation } from '../data/johorLocations';
import { BillboardImage } from './BillboardImage';

interface StrategicReportViewProps {
  selectedLocations: CorridorLocation[];
  isToastVisible: boolean;
  toastMessage: string;
  onDismissToast: () => void;
  onInspectOnMap: (locationId: string) => void;
  onOpenExplorer: () => void;
  onResetDefaultSelection: () => void;
  onRemoveLocation: (locationId: string) => void;
  isDefaultSelection: boolean;
}

function getTagClassName(tag: AudienceTag, mode: 'priorities' | 'segments') {
  if (mode === 'priorities') {
    return 'px-gutter-sm py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant text-label-sm';
  }
  if (tag.tone === 'green') {
    return 'px-gutter-md py-1 rounded-full bg-bigtree-green-soft border border-light-outline-variant text-light-secondary text-label-sm';
  }
  if (tag.tone === 'teal') {
    return 'px-gutter-md py-1 rounded-full bg-bsn-teal-soft border border-light-outline-variant text-light-primary text-label-sm';
  }
  return 'px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface text-label-sm';
}

export function StrategicReportView({
  selectedLocations,
  isToastVisible,
  toastMessage,
  onDismissToast,
  onInspectOnMap,
  onOpenExplorer,
  onResetDefaultSelection,
  onRemoveLocation,
  isDefaultSelection,
}: StrategicReportViewProps) {
  const summaryStats = useMemo(() => {
    if (
      selectedLocations.length === 2 &&
      selectedLocations[0]?.id === 'digital-tebrau' &&
      selectedLocations[1]?.id === 'cubig-causeway'
    ) {
      return {
        screensTitle: '2 Lokasi Utama',
        screensSubtitle: 'Koridor Tebrau & Tambak Johor',
        branchesTitle: '2 Cawangan Strategik',
        branchesSubtitle: 'BSN Tebrau & BSN Komtar JBCC',
        segmentsTitle: '3 Segmen Teras',
        segmentsSubtitle: 'Penjawat Awam, B40 & Professional',
      };
    }

    const uniqueCorridors = Array.from(new Set(selectedLocations.map((l) => l.corridorShort)));
    const uniqueBranches = Array.from(new Set(selectedLocations.map((l) => l.branchShort)));

    return {
      screensTitle: `${selectedLocations.length} Lokasi Utama`,
      screensSubtitle:
        uniqueCorridors.length > 0 ? uniqueCorridors.join(' · ') : 'Tiada koridor dipilih',
      branchesTitle: `${uniqueBranches.length} Cawangan Strategik`,
      branchesSubtitle:
        uniqueBranches.length > 0 ? uniqueBranches.join(' · ') : 'Tiada cawangan terhubung',
      segmentsTitle: selectedLocations.length > 0 ? '3 Segmen Teras' : '0 Segmen Aktif',
      segmentsSubtitle: 'Penjawat Awam, B40 & Professional',
    };
  }, [selectedLocations]);

  const handleExportCsv = () => {
    const header = [
      'Skrin Digital BigTree',
      'Koridor Utama',
      'Cawangan BSN Terhubung',
      'Jarak & Masa',
      'Audiens Dominan',
    ];
    const rows = selectedLocations.map((loc) => [
      loc.screenName,
      loc.corridorFull,
      loc.branchName,
      loc.distanceTableLabel,
      loc.tableAudienceSummary,
    ]);
    const csvContent = [header, ...rows]
      .map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'laporan-lokasi-strategik-bigtree-bsn-johor.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-gutter-xl py-section flex flex-col gap-section">
      {/* Confirmation Toast */}
      {isToastVisible ? (
        <div
          role="status"
          className="no-print px-gutter-lg py-gutter-md rounded-md bg-bigtree-green-soft border border-light-outline-variant text-light-secondary flex items-center justify-between gap-gutter-md"
        >
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              check_circle
            </span>
            <span className="font-body text-body-md">{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={onDismissToast}
            aria-label="Tutup notifikasi"
            className="text-light-secondary hover:text-light-on-secondary-container p-1 rounded-sm transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      ) : null}

      {/* Report Title & Overview */}
      <section className="flex flex-col gap-gutter-sm">
        <span className="font-body text-label-md text-light-primary uppercase tracking-wider">
          Ringkasan Eksekutif Koridor Johor Bahru
        </span>
        <h2 className="font-headline text-display-lg-mobile sm:text-display-lg text-light-on-surface text-balance">
          Padanan Skrin Digital BigTree &amp; Cawangan Bank BSN
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
          Laporan ini menghimpunkan lokasi skrin digital luar bangunan BigTree yang berada pada
          laluan komuter harian terus ke cawangan Bank Simpanan Nasional (BSN) di Johor Bahru.
        </p>
      </section>

      {/* 3 Executive Summary Cards (Non-Financial) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-body text-label-md text-light-on-surface-variant">
              Jumlah Skrin Dipilih
            </span>
            <span className="w-8 h-8 rounded-full bg-bigtree-green-soft text-light-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                tv_gen
              </span>
            </span>
          </div>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {summaryStats.screensTitle}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {summaryStats.screensSubtitle}
            </p>
          </div>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-body text-label-md text-light-on-surface-variant">
              Cawangan BSN Terhubung
            </span>
            <span className="w-8 h-8 rounded-full bg-bsn-teal-soft text-light-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                account_balance
              </span>
            </span>
          </div>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {summaryStats.branchesTitle}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {summaryStats.branchesSubtitle}
            </p>
          </div>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-body text-label-md text-light-on-surface-variant">
              Fokus Segmen Audiens
            </span>
            <span className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-tertiary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                groups
              </span>
            </span>
          </div>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {summaryStats.segmentsTitle}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {summaryStats.segmentsSubtitle}
            </p>
          </div>
        </article>
      </section>

      {selectedLocations.length === 0 ? (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-8 flex flex-col items-center justify-center text-center gap-4">
          <span className="w-12 h-12 rounded-full bg-bsn-teal-soft text-light-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
              map
            </span>
          </span>
          <div className="flex flex-col gap-1 max-w-md">
            <h3 className="font-headline text-headline-md text-light-on-surface">
              Tiada Lokasi Skrin Dipilih
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Sila pilih sekurang-kurangnya satu lokasi skrin digital BigTree melalui Peta Strategik
              Johor atau pulihkan senarai cadangan asal.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenExplorer}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-primary-container hover:bg-light-primary text-light-on-primary-container font-body text-label-lg transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                explore
              </span>
              <span>Buka Peta Strategik</span>
            </button>
            <button
              type="button"
              onClick={onResetDefaultSelection}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-variant text-light-on-surface font-body text-label-lg transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                restart_alt
              </span>
              <span>Pulihkan 2 Lokasi Utama</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Detailed Paired Location Cards */}
          <section className="flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Perincian Lokasi Pilihan
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Disusun mengikut keutamaan laluan cawangan
                </p>
              </div>
              <div className="no-print flex flex-wrap items-center gap-2">
                {!isDefaultSelection ? (
                  <button
                    type="button"
                    onClick={onResetDefaultSelection}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-light-on-surface-variant font-body text-label-md transition-colors duration-150 whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      restart_alt
                    </span>
                    <span>Pulihkan Asal</span>
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={onOpenExplorer}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-light-on-surface font-body text-label-md transition-colors duration-150 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-body-md text-bigtree-green" aria-hidden="true">
                    add_location_alt
                  </span>
                  <span>Urus Lokasi di Peta</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-light-on-surface font-body text-label-md transition-colors duration-150 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    download
                  </span>
                  <span>CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-light-on-surface font-body text-label-md transition-colors duration-150 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    print
                  </span>
                  <span>Cetak</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
              {selectedLocations.map((loc) => (
                <article
                  key={loc.id}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col"
                >
                  <div className="h-52 bg-light-surface-container-low relative shrink-0 overflow-hidden">
                    <BillboardImage
                      src={loc.imageUrl}
                      alt={loc.screenName}
                      subtitle={loc.corridorFull}
                    />
                  </div>

                  <div className="p-gutter-xl flex-1 flex flex-col gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-sm">
                      <span className="self-start inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-bigtree-green-soft text-light-secondary font-body text-label-sm">
                        <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                          alt_route
                        </span>
                        <span>{loc.routeBadge}</span>
                      </span>
                      <h4 className="font-headline text-headline-md text-light-on-surface">
                        {loc.screenName}
                      </h4>
                    </div>

                    {/* Branch Connection Box */}
                    <div className="bg-bsn-teal-soft border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <div className="flex items-center gap-gutter-sm min-w-0">
                          <span
                            className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                            aria-hidden="true"
                          >
                            account_balance
                          </span>
                          <span className="font-body text-title-sm text-light-on-surface truncate">
                            {loc.branchName}
                          </span>
                        </div>
                        <span className="font-mono text-mono-sm text-light-primary tabular-nums whitespace-nowrap shrink-0">
                          {loc.distanceLabel}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                        {loc.branchNarrative}
                      </p>
                    </div>

                    {/* Audience & Location Highlights */}
                    {loc.audienceDisplayMode === 'priorities' ? (
                      <div className="flex flex-col gap-gutter-md">
                        <div className="flex flex-col gap-gutter-xs">
                          <span className="font-body text-title-sm text-light-on-surface">
                            Target Audience Priorities
                          </span>
                          {loc.audienceDescription ? (
                            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                              {loc.audienceDescription}
                            </p>
                          ) : null}
                          <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                            {loc.audienceTags.map((tag) => (
                              <span
                                key={tag.label}
                                className={getTagClassName(tag, 'priorities')}
                              >
                                {tag.label}
                              </span>
                            ))}
                          </div>
                        </div>

                        {loc.catchmentNote ? (
                          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                            <div className="flex items-center gap-gutter-xs text-light-secondary">
                              <span
                                className="material-symbols-outlined text-body-md"
                                aria-hidden="true"
                              >
                                location_on
                              </span>
                              <span className="font-body text-label-md text-light-on-surface">
                                Strategic Location &amp; Catchment
                              </span>
                            </div>
                            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                              {loc.catchmentNote}
                            </p>
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-gutter-md">
                        <span className="font-body text-title-sm text-light-on-surface">
                          Profil Audiens Utama
                        </span>
                        <div className="flex flex-wrap gap-gutter-xs">
                          {loc.audienceTags.map((tag) => (
                            <span key={tag.label} className={getTagClassName(tag, 'segments')}>
                              {tag.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Card Footer Actions */}
                    <div className="no-print mt-auto pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectOnMap(loc.id)}
                        className="inline-flex items-center gap-1.5 text-light-primary hover:text-bsn-teal font-body text-label-md transition-colors duration-150"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          map
                        </span>
                        <span>Lihat Laluan pada Peta</span>
                      </button>

                      {selectedLocations.length > 1 ? (
                        <button
                          type="button"
                          onClick={() => onRemoveLocation(loc.id)}
                          className="inline-flex items-center gap-1 text-light-on-surface-variant hover:text-light-error font-body text-label-md transition-colors duration-150"
                          aria-label={`Keluarkan ${loc.screenName} daripada laporan`}
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            remove_circle_outline
                          </span>
                          <span>Keluarkan</span>
                        </button>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Strategic Corridor Comparison Table */}
          <section className="flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-md text-light-on-surface">
              Jadual Padanan Koridor Strategik
            </h3>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                      <th className="px-gutter-xl py-gutter-md font-body text-label-md text-light-on-surface-variant whitespace-nowrap">
                        Skrin Digital BigTree
                      </th>
                      <th className="px-gutter-xl py-gutter-md font-body text-label-md text-light-on-surface-variant whitespace-nowrap">
                        Koridor Utama
                      </th>
                      <th className="px-gutter-xl py-gutter-md font-body text-label-md text-light-on-surface-variant whitespace-nowrap">
                        Cawangan BSN Terhubung
                      </th>
                      <th className="px-gutter-xl py-gutter-md font-body text-label-md text-light-on-surface-variant whitespace-nowrap">
                        Jarak &amp; Masa
                      </th>
                      <th className="px-gutter-xl py-gutter-md font-body text-label-md text-light-on-surface-variant">
                        Audiens Dominan
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {selectedLocations.map((loc) => (
                      <tr
                        key={loc.id}
                        onClick={() => onInspectOnMap(loc.id)}
                        className="hover:bg-light-surface-container-low/70 cursor-pointer transition-colors duration-150"
                      >
                        <td className="px-gutter-xl py-gutter-lg font-body text-title-sm text-light-on-surface whitespace-nowrap">
                          {loc.screenName}
                        </td>
                        <td className="px-gutter-xl py-gutter-lg font-body text-body-sm text-light-on-surface-variant">
                          {loc.corridorFull}
                        </td>
                        <td className="px-gutter-xl py-gutter-lg font-body text-body-sm text-light-primary whitespace-nowrap">
                          {loc.branchName}
                        </td>
                        <td className="px-gutter-xl py-gutter-lg font-mono text-mono-sm text-light-on-surface tabular-nums whitespace-nowrap">
                          {loc.distanceTableLabel}
                        </td>
                        <td className="px-gutter-xl py-gutter-lg font-body text-body-sm text-light-on-surface-variant">
                          {loc.tableAudienceSummary}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
