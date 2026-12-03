import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Rating,
  Stack,
  Typography,
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import GavelIcon from '@mui/icons-material/Gavel';
import WeekendIcon from '@mui/icons-material/Weekend';

export default function DetailDialog({ holiday, open, onClose }) {
  if (!holiday) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
          <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
            {holiday.title}
          </Typography>
          {holiday.inalienable && (
            <Chip label="Irrenunciable" color="error" size="small" />
          )}
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {holiday.formattedDate} ({holiday.dateIso})
        </Typography>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5}>
          {holiday.inalienable && (
            <Alert severity="error" variant="outlined">
              <strong>Feriado Obligatorio e Irrenunciable:</strong> De acuerdo
              con la Ley N° 19.973, los trabajadores del comercio tienen derecho
              a descanso obligatorio salvo las excepciones legales expresas
              (clubes, restaurantes, farmacias de turno y espectáculos).
            </Alert>
          )}

          <div className="row g-3">
            <div className="col-12 col-sm-6">
              <Box sx={{ p: 1.5, bgcolor: 'background.default', borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  CLASIFICACIÓN
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {holiday.extraClassification}
                </Typography>
              </Box>
            </div>
            <div className="col-12 col-sm-6">
              <Box sx={{ p: 1.5, bgcolor: 'background.default', borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  ESTADO TEMPORAL (DAYJS)
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ fontWeight: 600 }}
                  color={holiday.isUpcoming ? 'success.main' : 'text.primary'}
                >
                  {holiday.countdownLabel}
                </Typography>
              </Box>
            </div>
          </div>

          <Divider />

          <Stack spacing={1.5}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <WeekendIcon color="primary" fontSize="small" />
              <Typography variant="body2">
                <strong>Análisis de Calendario:</strong> {holiday.longWeekendNote}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <GavelIcon color="primary" fontSize="small" />
              <Typography variant="body2">
                <strong>Marco Legal Asociado:</strong> {holiday.associatedLaw}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CalendarTodayIcon color="primary" fontSize="small" />
              <Typography variant="body2">
                <strong>Mes Calendario:</strong> {holiday.monthName}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2">
                <strong>Índice de Impacto Nacional:</strong>
              </Typography>
              <Rating value={holiday.impactRating} max={5} readOnly size="small" />
            </Box>
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 1.5 }}>
        <Button onClick={onClose} variant="contained" color="primary">
          Cerrar Ficha
        </Button>
      </DialogActions>
    </Dialog>
  );
}
