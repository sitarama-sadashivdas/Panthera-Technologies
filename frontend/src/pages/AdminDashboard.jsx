import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/api';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const statCards = [
  { id: 'employees', label: 'Total Employees', icon: '👥', gradient: 'linear-gradient(135deg, #6D28D9, #2575fc)' },
  { id: 'pending', label: 'Pending Requests', icon: '⏳', gradient: 'linear-gradient(135deg, #FB7185, #FF9800)' },
  { id: 'approved', label: 'Approved Requests', icon: '✓', gradient: 'linear-gradient(135deg, #10B981, #34D399)' },
  { id: 'rejected', label: 'Rejected Requests', icon: '✕', gradient: 'linear-gradient(135deg, #EF4444, #F97316)' }
];

export default function AdminDashboard(){
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(res => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleNavigate = (id) => {
    if (id === 'employees') navigate('/admin/employees');
    else navigate('/admin/requests');
  };

  return (
    <Layout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h2" sx={{ mb: 1, background: 'linear-gradient(90deg,#6D28D9,#06B6D4)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700 }}>
          Admin Dashboard
        </Typography>
        <Typography variant="body2" sx={{ color: '#666' }}>
          Manage leave requests, employees, and view system statistics.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {statCards.map(card => (
          <Grid item xs={12} sm={6} md={3} key={card.id}>
            <Card
              sx={{
                height: '100%',
                borderRadius: 3,
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                background: 'rgba(255,255,255,0.5)',
                border: '1px solid rgba(255,255,255,0.7)',
                '&:hover': {
                  transform: 'translateY(-12px)',
                  boxShadow: '0 20px 40px rgba(20,20,50,0.15)',
                  background: 'rgba(255,255,255,0.9)'
                }
              }}
            >
              <CardActionArea onClick={() => handleNavigate(card.id)} sx={{ height: '100%' }}>
                <CardContent sx={{ background: card.gradient, color: '#fff', py: 3, position: 'relative' }}>
                  <Typography variant="h2" sx={{ fontSize: '2.5rem', mb: 1 }}>
                    {card.icon}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ opacity: 0.9, mb: 1, textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, letterSpacing: 1 }}>
                    {card.label}
                  </Typography>
                  <Typography variant="h3" sx={{ fontWeight: 700, fontSize: '2.5rem' }}>
                    {loading ? '-' : stats?.[Object.keys(stats)[statCards.indexOf(card)]] ?? '-'}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Layout>
  );
}
