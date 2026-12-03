import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Chip,
  CircularProgress,
  InputAdornment,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import SearchIcon from '@mui/icons-material/Search';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import SummaryStatsBar from './SummaryStatsBar.jsx';
import DataCard from './DataCard.jsx';
import DataTable from './DataTable.jsx';
import DetailDialog from './DetailDialog.jsx';
import LoadingState from './LoadingState.jsx';

const FILTER_OPTIONS = [
  { id: 'all', label: 'Todos del año' },
  { id: 'upcoming', label: 'Próximos feriados' },
  { id: 'inalienable', label: 'Solo Irrenunciables' },
  { id: 'longWeekend', label: 'Fines de semana largos' },
];

export default function ImplementationView({
  holidays,
  featuredCards,
  summary,
  loading,
  refreshing,
  error,
  isFallback,
  statusMessage,
  formattedSyncTime,
  activeFilter,
  onFilterChange,
  searchTerm,
  onSearchChange,
  orderBy,
  orderDirection,
  onRequestSort,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  selectedHoliday,
  onSelectHoliday,
  onCloseDialog,
  onRefresh,
  onSimulateFallback,
  snackbar,
  onCloseSnackbar,
}) {
  return (
    <div className="container pt-4">
      {/* Encabezado interactivo y controles de recarga */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <div className="row align-items-center g-3">
          <div className="col-12 col-lg-7">
            <Typography variant="h4" gutterBottom sx={{ mb: 0.5 }}>
              Panel de Feriados Nacionales
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Datos adaptados y enriquecidos por la capa BFF en NestJS usando
              Dayjs.{' '}
              {formattedSyncTime && (
                <span>
                  Última sincronización: <strong>{formattedSyncTime}</strong>
                </span>
              )}
            </Typography>
          </div>

          <div className="col-12 col-lg-5">
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              justifyContent={{ lg: 'flex-end' }}
            >
              <Button
                variant="outlined"
                color="warning"
                size="medium"
                startIcon={<ShieldOutlinedIcon />}
                disabled={loading || refreshing}
                onClick={onSimulateFallback}
              >
                Probar Fallback
              </Button>

              <Button
                variant="contained"
                color="primary"
                size="medium"
                startIcon={
                  refreshing ? (
                    <CircularProgress size={18} color="inherit" />
                  ) : (
                    <RefreshIcon />
                  )
                }
                disabled={loading || refreshing}
                onClick={onRefresh}
                sx={{ fontWeight: 600 }}
              >
                {refreshing ? 'Actualizando...' : 'Recargar desde BFF'}
              </Button>
            </Stack>
          </div>
        </div>
      </Paper>

      {/* Alertas de Error o Resiliencia (Fallback) */}
      {error && (
        <Alert
          severity="error"
          className="mb-4"
          action={
            <Button color="inherit" size="small" onClick={onRefresh}>
              Reintentar
            </Button>
          }
        >
          <AlertTitle>Error de comunicación con el BFF</AlertTitle>
          {error}
        </Alert>
      )}

      {!error && isFallback && (
        <Alert severity="warning" className="mb-4">
          <AlertTitle>Modo Resiliencia Activo (Fallback BFF)</AlertTitle>
          {statusMessage}
        </Alert>
      )}

      {loading ? (
        <LoadingState />
      ) : (
        !error && (
          <>
            {/* KPIs Superiores en Grilla Bootstrap */}
            <SummaryStatsBar summary={summary} />

            {/* Barra de búsqueda y filtros por Chip */}
            <Paper elevation={1} sx={{ p: 2.5, mb: 4 }}>
              <div className="row align-items-center g-3">
                <div className="col-12 col-md-5">
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Buscar feriado, mes o ley (ej. Navidad, 19.973)..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon fontSize="small" color="action" />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </div>

                <div className="col-12 col-md-7">
                  <Stack
                    direction="row"
                    spacing={1}
                    useFlexGap
                    flexWrap="wrap"
                    justifyContent={{ md: 'flex-end' }}
                  >
                    {FILTER_OPTIONS.map((opt) => (
                      <Chip
                        key={opt.id}
                        label={opt.label}
                        clickable
                        color={activeFilter === opt.id ? 'primary' : 'default'}
                        variant={activeFilter === opt.id ? 'filled' : 'outlined'}
                        onClick={() => onFilterChange(opt.id)}
                        sx={{ fontWeight: activeFilter === opt.id ? 700 : 500 }}
                      />
                    ))}
                  </Stack>
                </div>
              </div>
            </Paper>

            {/* Sección 1: Tarjetas Cronológicas en Grilla Responsiva Bootstrap */}
            <Box className="mb-5">
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                className="mb-3"
                flexWrap="wrap"
                gap={1}
              >
                <Box>
                  <Typography variant="h5">
                    Tarjetas Cronológicas Destacadas
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Visualización en cuadrícula Bootstrap con contador de días
                    restantes, estado irrenunciable e impacto.
                  </Typography>
                </Box>
                <Chip
                  label={`Mostrando ${featuredCards.length} de ${holidays.length} resultados`}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              </Stack>

              {featuredCards.length === 0 ? (
                <Alert severity="info">
                  No hay feriados que coincidan con el filtro actual. Prueba
                  seleccionando &quot;Todos del año&quot;.
                </Alert>
              ) : (
                <div className="row g-3">
                  {featuredCards.map((holiday) => (
                    <div className="col-12 col-md-6 col-lg-4" key={holiday.id}>
                      <DataCard
                        holiday={holiday}
                        onSelectHoliday={onSelectHoliday}
                      />
                    </div>
                  ))}
                </div>
              )}
            </Box>

            {/* Sección 2: Tabla Resumen con Leyes Asociadas */}
            <Box>
              <Typography variant="h5" gutterBottom>
                Tabla Resumen Oficial y Normativa Legal
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mb-3">
                Haz clic en los encabezados para ordenar o selecciona cualquier
                fila para abrir el diálogo modal con la ficha extendida.
              </Typography>

              <DataTable
                holidays={holidays}
                orderBy={orderBy}
                orderDirection={orderDirection}
                onRequestSort={onRequestSort}
                page={page}
                rowsPerPage={rowsPerPage}
                onPageChange={onPageChange}
                onRowsPerPageChange={onRowsPerPageChange}
                onSelectHoliday={onSelectHoliday}
              />
            </Box>
          </>
        )
      )}

      {/* Diálogo Modal de Detalle */}
      <DetailDialog
        holiday={selectedHoliday}
        open={Boolean(selectedHoliday)}
        onClose={onCloseDialog}
      />

      {/* Feedback Flotante Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4500}
        onClose={onCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={onCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
}
