import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import BadgeIcon from '@mui/icons-material/Badge';
import EmailIcon from '@mui/icons-material/Email';
import SchoolIcon from '@mui/icons-material/School';

export default function TeamMemberCard({ member }) {
  return (
    <Card
      elevation={2}
      sx={{
        height: '100%',
        borderTop: '4px solid',
        borderColor: 'primary.main',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: 5,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center" className="mb-3">
          <Avatar
            sx={{
              width: 56,
              height: 56,
              bgcolor: 'primary.main',
              fontWeight: 700,
              fontSize: '1.15rem',
            }}
          >
            {member.initials}
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ lineHeight: 1.25 }}>
              {member.fullName}
            </Typography>
            <Chip
              icon={<SchoolIcon />}
              label={member.roleLabel}
              size="small"
              color="primary"
              variant="outlined"
              sx={{ mt: 0.75 }}
            />
          </Box>
        </Stack>

        <Divider className="my-2" />

        <Stack spacing={1.25} className="mt-3">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <BadgeIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              <strong>Rol USM:</strong> {member.rolUsm}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <EmailIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              <strong>Correo:</strong> {member.email}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
