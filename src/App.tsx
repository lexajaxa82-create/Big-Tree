import { useEffect, useMemo, useState } from 'react';
import { AppHeader, AppView } from './components/AppHeader';
import { JohorMapExplorerView } from './components/JohorMapExplorerView';
import { StrategicReportView } from './components/StrategicReportView';
import {
  DEFAULT_SELECTED_IDS,
  JOHOR_CORRIDOR_LOCATIONS,
} from './data/johorLocations';

function parseInitialState(): { view: AppView; selectedIds: string[] } {
  if (typeof window === 'undefined') {
    return { view: 'report', selectedIds: DEFAULT_SELECTED_IDS };
  }

  const params = new URLSearchParams(window.location.search);
  const viewParam = params.get('view');
  const selectedParam = params.get('selected');

  const validIds = new Set(JOHOR_CORRIDOR_LOCATIONS.map((loc) => loc.id));
  const parsedIds = selectedParam
    ? selectedParam
        .split(',')
        .map((id) => id.trim())
        .filter((id) => validIds.has(id))
    : [];

  return {
    view: viewParam === 'explorer' ? 'explorer' : 'report',
    selectedIds: parsedIds.length > 0 ? parsedIds : DEFAULT_SELECTED_IDS,
  };
}

export default function App() {
  const initialState = useMemo(() => parseInitialState(), []);
  const [activeView, setActiveView] = useState<AppView>(initialState.view);
  const [selectedIds, setSelectedIds] = useState<string[]>(initialState.selectedIds);
  const [focusedLocationId, setFocusedLocationId] = useState<string>(
    initialState.selectedIds[0] || DEFAULT_SELECTED_IDS[0]
  );
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState(
    'Pautan laporan strategik Johor berjaya disalin untuk perkongsian bersama pasukan BSN.'
  );

  const selectedLocations = useMemo(
    () => JOHOR_CORRIDOR_LOCATIONS.filter((loc) => selectedIds.includes(loc.id)),
    [selectedIds]
  );

  const isDefaultSelection = useMemo(() => {
    if (selectedIds.length !== DEFAULT_SELECTED_IDS.length) return false;
    return DEFAULT_SELECTED_IDS.every((id) => selectedIds.includes(id));
  }, [selectedIds]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('selected', selectedIds.join(','));
    if (activeView === 'explorer') {
      url.searchParams.set('view', 'explorer');
    } else {
      url.searchParams.delete('view');
    }
    window.history.replaceState({}, '', url.toString());
  }, [selectedIds, activeView]);

  const handleToggleSelected = (locationId: string) => {
    setSelectedIds((prev) =>
      prev.includes(locationId)
        ? prev.filter((id) => id !== locationId)
        : [...prev, locationId]
    );
  };

  const handleRemoveLocation = (locationId: string) => {
    setSelectedIds((prev) => prev.filter((id) => id !== locationId));
  };

  const handleResetDefaultSelection = () => {
    setSelectedIds(DEFAULT_SELECTED_IDS);
    setFocusedLocationId(DEFAULT_SELECTED_IDS[0]);
  };

  const handleInspectOnMap = (locationId: string) => {
    setFocusedLocationId(locationId);
    setActiveView('explorer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateView = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareReport = async () => {
    const shareUrl =
      typeof window !== 'undefined' ? window.location.href : '';

    try {
      if (navigator.clipboard && shareUrl) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setToastMessage(
        'Pautan laporan strategik Johor berjaya disalin untuk perkongsian bersama pasukan BSN.'
      );
    } catch {
      setToastMessage(
        'Laporan strategik Johor sedia untuk dikongsi bersama pasukan BSN.'
      );
    }
    setIsToastVisible(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <AppHeader
        activeView={activeView}
        selectedCount={selectedLocations.length}
        onNavigateView={handleNavigateView}
        onShareReport={handleShareReport}
        onResetDefaultSelection={handleResetDefaultSelection}
        isDefaultSelection={isDefaultSelection}
      />

      {activeView === 'report' ? (
        <StrategicReportView
          selectedLocations={selectedLocations}
          isToastVisible={isToastVisible}
          toastMessage={toastMessage}
          onDismissToast={() => setIsToastVisible(false)}
          onInspectOnMap={handleInspectOnMap}
          onOpenExplorer={() => handleNavigateView('explorer')}
          onResetDefaultSelection={handleResetDefaultSelection}
          onRemoveLocation={handleRemoveLocation}
          isDefaultSelection={isDefaultSelection}
        />
      ) : (
        <JohorMapExplorerView
          locations={JOHOR_CORRIDOR_LOCATIONS}
          selectedIds={selectedIds}
          focusedLocationId={focusedLocationId}
          onFocusLocation={setFocusedLocationId}
          onToggleSelected={handleToggleSelected}
          onOpenReport={() => handleNavigateView('report')}
        />
      )}
    </div>
  );
}
