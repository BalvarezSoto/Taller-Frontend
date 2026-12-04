import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import { useData } from '../context/DataContext.jsx';
import ImplementationView from '../components/ImplementationView.jsx';

dayjs.locale('es');

export default function ImplementationContainer() {
  const {
    holidays,
    summary,
    loading,
    refreshing,
    error,
    isFallback,
    statusMessage,
    fetchedAt,
    refreshData,
  } = useData();

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [orderBy, setOrderBy] = useState('dateIso');
  const [orderDirection, setOrderDirection] = useState('asc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedHoliday, setSelectedHoliday] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  const formattedSyncTime = useMemo(() => {
    if (!fetchedAt) return '';
    return dayjs(fetchedAt).format('DD/MM/YYYY HH:mm:ss');
  }, [fetchedAt]);

  const filteredAndSortedHolidays = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const filtered = holidays.filter((item) => {
      if (activeFilter === 'upcoming' && !item.isUpcoming) return false;
      if (activeFilter === 'inalienable' && !item.inalienable) return false;
      if (activeFilter === 'longWeekend' && !item.isLongWeekend) return false;

      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.monthName.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.associatedLaw.toLowerCase().includes(query)
      );
    });

    return [...filtered].sort((a, b) => {
      const valA = a[orderBy] ?? '';
      const valB = b[orderBy] ?? '';
      const comparison = String(valA).localeCompare(String(valB), 'es', {
        numeric: true,
      });
      return orderDirection === 'asc' ? comparison : -comparison;
    });
  }, [holidays, activeFilter, searchTerm, orderBy, orderDirection]);

  // Para la cuadrícula de tarjetas priorizamos próximos feriados cuando hay muchos items
  const featuredCards = useMemo(() => {
    if (activeFilter !== 'all' || searchTerm.trim()) {
      return filteredAndSortedHolidays.slice(0, 6);
    }
    const upcoming = filteredAndSortedHolidays.filter((h) => h.isUpcoming);
    if (upcoming.length >= 6) {
      return upcoming.slice(0, 6);
    }
    const pastOrImportant = filteredAndSortedHolidays.filter(
      (h) => !h.isUpcoming && (h.inalienable || h.isLongWeekend),
    );
    return [...upcoming, ...pastOrImportant].slice(0, 6);
  }, [filteredAndSortedHolidays, activeFilter, searchTerm]);

  const handleFilterChange = (newFilter) => {
    setActiveFilter(newFilter);
    setPage(0);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setPage(0);
  };

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && orderDirection === 'asc';
    setOrderDirection(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handlePageChange = (_event, newPage) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleRefresh = async () => {
    const result = await refreshData({ simulateFallback: false });
    if (!result.ok) {
      setSnackbar({
        open: true,
        message: 'Error al recargar datos desde el BFF.',
        severity: 'error',
      });
    } else if (result.isFallback) {
      setSnackbar({
        open: true,
        message:
          'Datos actualizados usando el catálogo de respaldo (Fallback BFF).',
        severity: 'warning',
      });
    } else {
      setSnackbar({
        open: true,
        message: 'Catálogo de feriados actualizado correctamente desde el BFF.',
        severity: 'success',
      });
    }
  };

  const handleSimulateFallback = async () => {
    const result = await refreshData({ simulateFallback: true });
    if (result.ok) {
      setSnackbar({
        open: true,
        message:
          'Simulación de caída externa activada: el BFF respondió con datos de Fallback sin colapsar.',
        severity: 'warning',
      });
    } else {
      setSnackbar({
        open: true,
        message: 'No se pudo conectar al BFF para simular el fallback.',
        severity: 'error',
      });
    }
  };

  const handleCloseSnackbar = (_event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <ImplementationView
      holidays={filteredAndSortedHolidays}
      featuredCards={featuredCards}
      summary={summary}
      loading={loading}
      refreshing={refreshing}
      error={error}
      isFallback={isFallback}
      statusMessage={statusMessage}
      formattedSyncTime={formattedSyncTime}
      activeFilter={activeFilter}
      onFilterChange={handleFilterChange}
      searchTerm={searchTerm}
      onSearchChange={handleSearchChange}
      orderBy={orderBy}
      orderDirection={orderDirection}
      onRequestSort={handleRequestSort}
      page={page}
      rowsPerPage={rowsPerPage}
      onPageChange={handlePageChange}
      onRowsPerPageChange={handleRowsPerPageChange}
      selectedHoliday={selectedHoliday}
      onSelectHoliday={setSelectedHoliday}
      onCloseDialog={() => setSelectedHoliday(null)}
      onRefresh={handleRefresh}
      onSimulateFallback={handleSimulateFallback}
      snackbar={snackbar}
      onCloseSnackbar={handleCloseSnackbar}
    />
  );
}
