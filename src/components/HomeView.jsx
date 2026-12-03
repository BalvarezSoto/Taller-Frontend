import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import HubIcon from '@mui/icons-material/Hub';
import PublicIcon from '@mui/icons-material/Public';
import ShieldIcon from '@mui/icons-material/Shield';
import StorageIcon from '@mui/icons-material/Storage';
import TeamMemberCard from './TeamMemberCard.jsx';

export default function HomeView({
  teamMembers,
  architectureLayers,
  summary,
  isFallback,
  loading,
  onGoToImplementation,
}) {
  return (
    <div className="container pt-4">
      {/* Hero de bienvenida */}
      <Paper
        elevation={3}
        sx={{
          p: { xs: 3, md: 5 },
          mb: 4,
          background:
            'linear-gradient(135deg, #072849 0%, #0b3c6d 60%, #1d5a96 100%)',
          color: '#fff',
          borderRadius: 3,
        }}
      >
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-8">
            <Stack direction="row" spacing={1} flexWrap="wrap" className="mb-3">
              <Chip
                label="React 19 + Vite"
                size="small"
                sx={{ bgcolor: 'rgba(255,255,255,0.18)', color: '#fff' }}
              />
              <Chip
                label="Material UI + Bootstrap Grid"
                size="small"
                sx={{ bgcolor: 'rgba(255,255,255,0.18)', color: '#fff' }}
              />
              <Chip
                label="NestJS BFF + Resiliencia"
                size="small"
                sx={{ bgcolor: 'rgba(255,255,255,0.18)', color: '#fff' }}
              />
            </Stack>

            <Typography variant="h4" gutterBottom>
              Catálogo Oficial de Feriados Nacionales de Chile
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.92, mb: 3 }}>
              Aplicación web desacoplada construida bajo el patrón{' '}
              <strong>Backend for Frontend (BFF)</strong>. El cliente React
              consume únicamente endpoints adaptados por un servicio intermedio
              en <strong>NestJS</strong>, el cual transforma, enriquece con{' '}
              <strong>Dayjs</strong> y protege con mecanismos de{' '}
              <strong>Fallback</strong> las consultas hacia la API pública de{' '}
              <strong>Boostr Chile</strong>.
            </Typography>

            <Button
              variant="contained"
              color="secondary"
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={onGoToImplementation}
              sx={{ fontWeight: 700, px: 3, py: 1.25 }}
            >
              Explorar Vista de Implementación
            </Button>
          </div>

          <div className="col-12 col-lg-4">
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                bgcolor: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.22)',
                color: '#fff',
                borderRadius: 2,
              }}
            >
              <Typography variant="subtitle2" sx={{ opacity: 0.85 }} gutterBottom>
                ESTADO EN TIEMPO REAL DEL BFF
              </Typography>
              {loading ? (
                <Typography variant="body2">
                  Sincronizando resumen inicial con el servicio BFF...
                </Typography>
              ) : summary ? (
                <Stack spacing={1}>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Año {summary.year}: {summary.totalHolidays} feriados
                  </Typography>
                  <Typography variant="body2">
                    • {summary.inalienableCount} feriados irrenunciables
                  </Typography>
                  <Typography variant="body2">
                    • {summary.longWeekendCount} fines de semana largos
                  </Typography>
                  <Typography variant="body2">
                    • {summary.upcomingCount} feriados restantes en el año
                  </Typography>
                  {summary.nextHoliday && (
                    <Chip
                      label={`Próximo: ${summary.nextHoliday.title} (${summary.nextHoliday.countdownLabel})`}
                      size="small"
                      sx={{
                        mt: 1,
                        bgcolor: 'rgba(255,255,255,0.22)',
                        color: '#fff',
                        fontWeight: 600,
                      }}
                    />
                  )}
                </Stack>
              ) : (
                <Typography variant="body2">
                  Inicia el servidor BFF en el puerto 3000 para visualizar las
                  métricas en vivo.
                </Typography>
              )}
            </Paper>
          </div>
        </div>
      </Paper>

      {isFallback && (
        <Alert severity="warning" className="mb-4">
          Actualmente el BFF está operando en modo resiliencia (Fallback local)
          ante indisponibilidad temporal de la API externa.
        </Alert>
      )}

      {/* Descripción de API pública y rol del BFF */}
      <Typography variant="h5" className="mb-3">
        Arquitectura Desacoplada y Función del BFF
      </Typography>
      <div className="row g-3 mb-5">
        {architectureLayers.map((layer) => {
          const IconComponent =
            layer.icon === 'public'
              ? PublicIcon
              : layer.icon === 'hub'
                ? HubIcon
                : layer.icon === 'shield'
                  ? ShieldIcon
                  : StorageIcon;

          return (
            <div className="col-12 col-md-6 col-lg-3" key={layer.title}>
              <Card elevation={1} sx={{ height: '100%' }}>
                <CardContent>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      p: 1,
                      borderRadius: 2,
                      bgcolor: 'primary.main',
                      color: '#fff',
                      mb: 1.5,
                    }}
                  >
                    <IconComponent fontSize="small" />
                  </Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }} gutterBottom>
                    {layer.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {layer.description}
                  </Typography>
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>

      <Divider className="mb-4" />

      {/* Identificación del equipo */}
      <Box className="mb-3">
        <Typography variant="h5" gutterBottom>
          Integrantes del Equipo
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Taller de Desarrollo Frontend &amp; Backend for Frontend (BFF) —
          Universidad Técnica Federico Santa María.
        </Typography>
      </Box>

      <div className="row g-4">
        {teamMembers.map((member) => (
          <div className="col-12 col-md-6" key={member.fullName}>
            <TeamMemberCard member={member} />
          </div>
        ))}
      </div>
    </div>
  );
}
