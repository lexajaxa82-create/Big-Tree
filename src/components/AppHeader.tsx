export type AppView = 'report' | 'explorer';

interface AppHeaderProps {
  activeView: AppView;
  selectedCount: number;
  onNavigateView: (view: AppView) => void;
  onShareReport: () => void;
  onResetDefaultSelection: () => void;
  isDefaultSelection: boolean;
}

export function AppHeader({
  activeView,
  selectedCount,
  onNavigateView,
  onShareReport,
  onResetDefaultSelection,
  isDefaultSelection,
}: AppHeaderProps) {
  return (
    <header className="h-16 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 sm:px-gutter-xl flex items-center justify-between gap-4 sm:gap-gutter-lg shrink-0 sticky top-0 z-30">
      <div className="flex items-center gap-gutter-md min-w-0">
        {activeView === 'report' ? (
          <button
            type="button"
            onClick={() => onNavigateView('explorer')}
            aria-label="Kembali ke Peta Strategik"
            title="Buka Peta Strategik Johor"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bsn-teal focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              arrow_back
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigateView('report')}
            aria-label="Kembali ke Laporan Ringkasan"
            title="Buka Laporan Ringkasan"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bsn-teal focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              summarize
            </span>
          </button>
        )}

        <div className="flex items-center gap-gutter-xs shrink-0" aria-hidden="true">
          <span className="w-3 h-7 rounded-sm bg-bigtree-green inline-block" />
          <span className="w-3 h-7 rounded-sm bg-bsn-teal inline-block" />
        </div>

        <div className="flex items-center gap-gutter-sm min-w-0">
          <h1 className="font-headline text-headline-md text-light-on-surface tracking-tight whitespace-nowrap shrink-0">
            BigTree <span className="text-light-on-surface-variant font-body">x</span>{' '}
            <span className="text-bsn-teal">BSN</span>
          </h1>
          <span
            className="hidden sm:inline-block h-5 w-px bg-light-outline-variant shrink-0"
            aria-hidden="true"
          />
          <span className="hidden sm:inline-block font-body text-title-sm text-light-on-surface-variant truncate">
            {activeView === 'report'
              ? 'Laporan Lokasi Strategik Johor'
              : 'Peta Koridor Strategik Johor'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-gutter-md shrink-0">
        {!isDefaultSelection && activeView === 'explorer' ? (
          <button
            type="button"
            onClick={onResetDefaultSelection}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-variant text-light-on-surface-variant font-body text-label-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              restart_alt
            </span>
            <span>Pulihkan 2 Asal</span>
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => onNavigateView(activeView === 'report' ? 'explorer' : 'report')}
          className="px-gutter-md py-1 rounded-full bg-bsn-teal-soft text-light-primary font-body text-label-md hover:bg-light-surface-variant transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
          title={
            activeView === 'report'
              ? 'Ubah suai pilihan lokasi di peta'
              : 'Lihat laporan untuk lokasi terpilih'
          }
        >
          {selectedCount} Lokasi Dipilih
        </button>

        {activeView === 'report' ? (
          <button
            type="button"
            onClick={onShareReport}
            className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary-container hover:bg-light-primary text-light-on-primary-container font-body text-label-lg px-gutter-lg py-gutter-sm rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bsn-teal focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              share
            </span>
            <span className="hidden sm:inline">Kongsi Senarai Pilihan</span>
            <span className="sm:hidden">Kongsi</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigateView('report')}
            className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary-container hover:bg-light-primary text-light-on-primary-container font-body text-label-lg px-gutter-lg py-gutter-sm rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bsn-teal focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              description
            </span>
            <span className="hidden sm:inline">Lihat Laporan Ringkasan</span>
            <span className="sm:hidden">Laporan</span>
          </button>
        )}
      </div>
    </header>
  );
}
