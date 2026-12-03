import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { fetchHolidaysFromBff } from '../services/bffClient';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [holidays, setHolidays] = useState([]);
  const [upcomingHolidays, setUpcomingHolidays] = useState([]);
  const [summary, setSummary] = useState(null);
  const [isFallback, setIsFallback] = useState(false);
  const [source, setSource] = useState('boostr-api');
  const [statusMessage, setStatusMessage] = useState('');
  const [fetchedAt, setFetchedAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadHolidays = useCallback(
    async ({ isManualRefresh = false, simulateFallback = false } = {}) => {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const envelope = await fetchHolidaysFromBff({ simulateFallback });
        setHolidays(Array.isArray(envelope.holidays) ? envelope.holidays : []);
        setUpcomingHolidays(
          Array.isArray(envelope.upcomingHolidays)
            ? envelope.upcomingHolidays
            : [],
        );
        setSummary(envelope.summary ?? null);
        setIsFallback(Boolean(envelope.isFallback));
        setSource(envelope.source ?? 'boostr-api');
        setStatusMessage(envelope.message ?? 'Datos sincronizados con el BFF.');
        setFetchedAt(envelope.fetchedAt ?? new Date().toISOString());
        return { ok: true, isFallback: Boolean(envelope.isFallback) };
      } catch (err) {
        const friendlyError =
          err?.response?.data?.message ||
          'No fue posible conectar con el servicio BFF (http://localhost:3000/api/holidays). Verifica que el servidor NestJS esté en ejecución.';
        setError(friendlyError);
        return { ok: false, error: friendlyError };
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [],
  );

  useEffect(() => {
    loadHolidays({ isManualRefresh: false });
  }, [loadHolidays]);

  const refreshData = useCallback(
    ({ simulateFallback = false } = {}) =>
      loadHolidays({ isManualRefresh: true, simulateFallback }),
    [loadHolidays],
  );

  const contextValue = useMemo(
    () => ({
      holidays,
      upcomingHolidays,
      summary,
      isFallback,
      source,
      statusMessage,
      fetchedAt,
      loading,
      refreshing,
      error,
      refreshData,
    }),
    [
      holidays,
      upcomingHolidays,
      summary,
      isFallback,
      source,
      statusMessage,
      fetchedAt,
      loading,
      refreshing,
      error,
      refreshData,
    ],
  );

  return (
    <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData debe utilizarse dentro de un <DataProvider>');
  }
  return context;
}
