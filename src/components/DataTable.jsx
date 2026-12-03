import {
  Badge,
  Button,
  Chip,
  Paper,
  Rating,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Typography,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';

export default function DataTable({
  holidays,
  orderBy,
  orderDirection,
  onRequestSort,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onSelectHoliday,
}) {
  const paginatedRows = holidays.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  return (
    <Paper elevation={2} sx={{ overflow: 'hidden' }}>
      <TableContainer>
        <Table size="medium" aria-label="Tabla resumen de feriados y leyes asociadas">
          <TableHead sx={{ bgcolor: 'primary.main' }}>
            <TableRow>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>
                <TableSortLabel
                  active={orderBy === 'dateIso'}
                  direction={orderBy === 'dateIso' ? orderDirection : 'asc'}
                  onClick={() => onRequestSort('dateIso')}
                  sx={{
                    color: '#fff !important',
                    '& .MuiTableSortLabel-icon': { color: '#fff !important' },
                  }}
                >
                  Fecha
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>
                <TableSortLabel
                  active={orderBy === 'title'}
                  direction={orderBy === 'title' ? orderDirection : 'asc'}
                  onClick={() => onRequestSort('title')}
                  sx={{
                    color: '#fff !important',
                    '& .MuiTableSortLabel-icon': { color: '#fff !important' },
                  }}
                >
                  Feriado Oficial
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>
                Carácter / Tipo
              </TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>
                Cuenta Regresiva
              </TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>
                Ley Asociada
              </TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }} align="center">
                Impacto
              </TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }} align="right">
                Detalle
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    No se encontraron feriados con los criterios de filtrado seleccionados.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              paginatedRows.map((item) => (
                <TableRow
                  key={item.id}
                  hover
                  sx={{
                    cursor: 'pointer',
                    bgcolor: item.inalienable
                      ? 'rgba(211, 47, 47, 0.03)'
                      : 'inherit',
                  }}
                  onClick={() => onSelectHoliday(item)}
                >
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {item.shortDate}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {item.dayOfWeek}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {item.title}
                    </Typography>
                    {item.isLongWeekend && (
                      <Chip
                        label="Fin de semana largo"
                        color="warning"
                        size="small"
                        sx={{ mt: 0.5, height: 20, fontSize: '0.7rem' }}
                      />
                    )}
                  </TableCell>

                  <TableCell>
                    <div className="d-flex flex-wrap gap-1">
                      {item.inalienable && (
                        <Chip
                          label="Irrenunciable"
                          color="error"
                          size="small"
                          sx={{ fontWeight: 700 }}
                        />
                      )}
                      <Chip
                        label={item.category}
                        size="small"
                        color={item.category === 'Civil' ? 'primary' : 'info'}
                        variant="outlined"
                      />
                    </div>
                  </TableCell>

                  <TableCell sx={{ whiteSpace: 'nowrap' }}>
                    <Badge
                      color={item.isUpcoming ? 'success' : 'default'}
                      variant="dot"
                      sx={{ mr: 1 }}
                    />
                    <Typography
                      variant="body2"
                      color={item.isUpcoming ? 'success.main' : 'text.secondary'}
                      sx={{ display: 'inline', fontWeight: item.isUpcoming ? 600 : 400 }}
                    >
                      {item.countdownLabel}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {item.associatedLaw}
                    </Typography>
                  </TableCell>

                  <TableCell align="center">
                    <Rating value={item.impactRating} max={5} size="small" readOnly />
                  </TableCell>

                  <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                    <Button
                      size="small"
                      variant="text"
                      startIcon={<VisibilityIcon />}
                      onClick={() => onSelectHoliday(item)}
                    >
                      Abrir
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={holidays.length}
        page={page}
        onPageChange={onPageChange}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={onRowsPerPageChange}
        rowsPerPageOptions={[5, 10, 20]}
        labelRowsPerPage="Filas por página:"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}–${to} de ${count}`
        }
      />
    </Paper>
  );
}
