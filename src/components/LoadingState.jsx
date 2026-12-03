import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';

export default function LoadingState() {
  return (
    <Box>
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        justifyContent="center"
        className="my-4"
      >
        <CircularProgress size={28} color="primary" />
        <Typography variant="body1" color="text.secondary">
          Consultando y transformando feriados desde la capa BFF (NestJS)...
        </Typography>
      </Stack>

      <div className="row g-3 mb-4">
        {[1, 2, 3, 4].map((n) => (
          <div className="col-12 col-sm-6 col-lg-3" key={n}>
            <Card elevation={1}>
              <CardContent>
                <Skeleton variant="text" width="60%" height={20} />
                <Skeleton variant="text" width="40%" height={44} />
                <Skeleton variant="rounded" width="80%" height={24} />
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      <div className="row g-3 mb-4">
        {[1, 2, 3].map((n) => (
          <div className="col-12 col-md-6 col-lg-4" key={n}>
            <Card elevation={1}>
              <CardContent>
                <Skeleton variant="circular" width={40} height={40} className="mb-2" />
                <Skeleton variant="text" width="75%" height={28} />
                <Skeleton variant="text" width="55%" height={20} className="mb-2" />
                <Skeleton variant="rounded" height={64} />
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      <Paper elevation={1} sx={{ p: 2 }}>
        <Skeleton variant="rounded" height={42} className="mb-2" />
        {[1, 2, 3, 4].map((row) => (
          <Skeleton key={row} variant="text" height={38} />
        ))}
      </Paper>
    </Box>
  );
}
