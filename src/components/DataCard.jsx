import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Rating,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import EventIcon from '@mui/icons-material/Event';
import GavelIcon from '@mui/icons-material/Gavel';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import WeekendIcon from '@mui/icons-material/Weekend';

export default function DataCard({ holiday, onSelectHoliday }) {
  const badgeNumber =
    holiday.daysRemaining >= 0 ? holiday.daysRemaining : 0;

  return (
    <Card
      elevation={2}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderLeft: '5px solid',
        borderColor: holiday.inalienable
          ? 'error.main'
          : holiday.isUpcoming
            ? 'primary.main'
            : 'grey.400',
        transition: 'transform 0.18s ease, box-shadow 0.18s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: 5,
        },
      }}
    >
      <CardHeader
        avatar={
          <Tooltip
            title={
              holiday.isUpcoming
                ? `${holiday.countdownLabel}`
                : 'Feriado ya transcurrido'
            }
          >
            <Badge
              badgeContent={holiday.isUpcoming ? badgeNumber : null}
              color={holiday.daysRemaining === 0 ? 'secondary' : 'primary'}
              max={365}
            >
              <Avatar
                sx={{
                  bgcolor: holiday.inalienable ? 'error.main' : 'primary.main',
                }}
              >
                <EventIcon fontSize="small" />
              </Avatar>
            </Badge>
          </Tooltip>
        }
        title={
          <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.25 }}>
            {holiday.title}
          </Typography>
        }
        subheader={holiday.formattedDate}
      />

      <CardContent sx={{ flexGrow: 1, pt: 0 }}>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" className="mb-3">
          {holiday.inalienable ? (
            <Chip
              label="Irrenunciable"
              color="default"
              size="small"
              sx={{ fontWeight: 700 }}
            />
          ) : (
            <Chip label="Renunciable" color="default" size="small" variant="outlined" />
          )}

          <Chip
            label={holiday.category}
            color={holiday.category === 'Civil' ? 'primary' : 'info'}
            size="small"
            variant="outlined"
          />

          <Chip
            label={holiday.countdownLabel}
            color={holiday.isUpcoming ? 'success' : 'default'}
            size="small"
          />

          {holiday.isLongWeekend && (
            <Chip
              icon={<WeekendIcon />}
              label="Fin de semana largo"
              color="warning"
              size="small"
            />
          )}
        </Stack>

        <Divider className="my-2" />

        <Stack spacing={1} className="mt-2">
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
            <GavelIcon fontSize="small" color="action" sx={{ mt: 0.2 }} />
            <Typography variant="body2" color="text.secondary">
              {holiday.associatedLaw}
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              pt: 0.5,
            }}
          >
            <Typography variant="caption" color="text.secondary">
              Impacto descanso / comercio:
            </Typography>
            <Rating value={holiday.impactRating} max={5} size="small" readOnly />
          </Box>
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2, pt: 0, justifyContent: 'flex-end' }}>
        <Button
          size="small"
          variant="outlined"
          startIcon={<InfoOutlinedIcon />}
          onClick={() => onSelectHoliday(holiday)}
        >
          Ver ficha legal
        </Button>
      </CardActions>
    </Card>
  );
}
