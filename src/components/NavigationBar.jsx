import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Box,
  Button,
  Chip,
  Toolbar,
  Typography,
} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import HomeIcon from '@mui/icons-material/Home';
import AssessmentIcon from '@mui/icons-material/Assessment';

export default function NavigationBar() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isImplementation = location.pathname === '/implementacion';

  return (
    <AppBar position="sticky" elevation={2} color="primary">
      <div className="container">
        <Toolbar disableGutters sx={{ gap: 2, flexWrap: 'wrap', py: 0.75 }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              textDecoration: 'none',
              color: 'inherit',
              flexGrow: 1,
            }}
          >
            <CalendarMonthIcon fontSize="medium" />
            <Box>
              <Typography variant="h6" sx={{ lineHeight: 1.15 }}>
                Feriados Chile · BFF
              </Typography>
              <Typography
                variant="caption"
                sx={{ opacity: 0.85, display: { xs: 'none', sm: 'block' } }}
              >
                React 19 + Material UI + NestJS BFF
              </Typography>
            </Box>
          </Box>

          <Chip
            label="USM · Taller Frontend"
            size="small"
            sx={{
              bgcolor: 'rgba(255,255,255,0.16)',
              color: '#fff',
              fontWeight: 500,
              display: { xs: 'none', md: 'inline-flex' },
            }}
          />

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              component={RouterLink}
              to="/"
              startIcon={<HomeIcon />}
              variant={isHome ? 'contained' : 'text'}
              color={isHome ? 'secondary' : 'inherit'}
              sx={{
                fontWeight: 600,
                bgcolor: isHome ? 'rgba(255,255,255,0.22)' : 'transparent',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.3)',
                },
              }}
            >
              Inicio
            </Button>
            <Button
              component={RouterLink}
              to="/implementacion"
              startIcon={<AssessmentIcon />}
              variant={isImplementation ? 'contained' : 'text'}
              color={isImplementation ? 'secondary' : 'inherit'}
              sx={{
                fontWeight: 600,
                bgcolor: isImplementation
                  ? 'rgba(255,255,255,0.22)'
                  : 'transparent',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.3)',
                },
              }}
            >
              Implementación
            </Button>
          </Box>
        </Toolbar>
      </div>
    </AppBar>
  );
}
