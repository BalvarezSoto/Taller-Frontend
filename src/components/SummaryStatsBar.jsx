import { Badge, Box, Card, CardContent, Chip, Typography } from '@mui/material';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import GavelIcon from '@mui/icons-material/Gavel';
import UpcomingIcon from '@mui/icons-material/Upcoming';
import WeekendIcon from '@mui/icons-material/Weekend';

export default function SummaryStatsBar({ summary }) {
  if (!summary) return null;

  const stats = [
    {
      label: `Total Feriados ${summary.year}`,
      value: summary.totalHolidays,
      helper: 'Catálogo anual oficial',
      icon: EventAvailableIcon,
      badgeContent: summary.year,
      color: 'primary',
    },
    {
      label: 'Próximos Feriados',
      value: summary.upcomingCount,
      helper: summary.nextHoliday
        ? `Siguiente: ${summary.nextHoliday.shortDate}`
        : 'Año finalizado',
      icon: UpcomingIcon,
      badgeContent: summary.upcomingCount,
      color: 'success',
    },
    {
      label: 'Irrenunciables',
      value: summary.inalienableCount,
      helper: 'Protegidos por Ley N° 19.973',
      icon: GavelIcon,
      badgeContent: summary.inalienableCount,
      color: 'error',
    },
    {
      label: 'Fines de Semana Largos',
      value: summary.longWeekendCount,
      helper: 'Coinciden en lunes o viernes',
      icon: WeekendIcon,
      badgeContent: summary.longWeekendCount,
      color: 'warning',
    },
  ];

  return (
    <div className="row g-3 mb-4">
      {stats.map((item) => {
        const IconComp = item.icon;
        return (
          <div className="col-12 col-sm-6 col-lg-3" key={item.label}>
            <Card elevation={2} sx={{ height: '100%' }}>
              <CardContent
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {item.label.toUpperCase()}
                  </Typography>
                  <Typography variant="h4" sx={{ my: 0.5 }}>
                    {item.value}
                  </Typography>
                  <Chip label={item.helper} size="small" variant="outlined" />
                </Box>

                <Badge badgeContent={item.badgeContent} color={item.color} max={9999}>
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      bgcolor: `${item.color}.main`,
                      color: '#fff',
                      display: 'flex',
                    }}
                  >
                    <IconComp />
                  </Box>
                </Badge>
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
