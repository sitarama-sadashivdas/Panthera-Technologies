import React, { useContext } from 'react';
import Layout from '../components/Layout';
import { AuthContext } from '../contexts/AuthContext';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';

export default function ProfilePage(){
  const { user } = useContext(AuthContext);

  const getInitials = (name) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';
  };

  const profileItems = [
    { label: 'Name', value: user?.name },
    { label: 'Email', value: user?.email },
    { label: 'Role', value: user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1) },
    { label: 'Department', value: user?.department?.name || '-' },
    { label: 'Joining Date', value: user?.joiningDate ? new Date(user.joiningDate).toLocaleDateString() : '-' }
  ];

  return (
    <Layout>
      <Typography variant="h4" component="h2" sx={{ mb: 3, background: 'linear-gradient(90deg,#6D28D9,#06B6D4)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700 }}>
        My Profile
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ textAlign: 'center', borderRadius: 3, background: 'linear-gradient(135deg, rgba(109,40,217,0.08), rgba(6,182,212,0.08))', border: '1px solid rgba(109,40,217,0.2)' }}>
            <CardContent sx={{ pt: 4 }}>
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  margin: '0 auto 16px',
                  background: 'linear-gradient(135deg, #6D28D9, #06B6D4)',
                  fontSize: '2rem',
                  fontWeight: 700,
                  boxShadow: '0 8px 20px rgba(109, 40, 217, 0.3)'
                }}
              >
                {getInitials(user?.name)}
              </Avatar>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1a1a', mb: 1 }}>
                {user?.name}
              </Typography>
              <Typography variant="body2" sx={{ color: '#6D28D9', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>
                {user?.role || 'User'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#1a1a1a' }}>
                Account Information
              </Typography>

              <Grid container spacing={3}>
                {profileItems.map((item, idx) => (
                  <Grid item xs={12} sm={6} key={idx}>
                    <Box sx={{ pb: 2, borderBottom: '1px solid rgba(109,40,217,0.08)' }}>
                      <Typography variant="body2" sx={{ color: '#666', mb: 0.5, fontWeight: 600, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: 0.5 }}>
                        {item.label}
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#1a1a1a', fontWeight: 500 }}>
                        {item.value || '-'}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Layout>
  );
}
