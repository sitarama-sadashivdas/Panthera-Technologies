import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/api';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function EmployeeDashboard(){
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();
  useEffect(()=>{
    api.get('/leaves/dashboard').then(res=>setStats(res.data)).catch(()=>{});
  },[]);
  const gradients = [
    'linear-gradient(135deg,#6a11cb,#2575fc)',
    'linear-gradient(135deg,#ff7eb3,#ff758c)',
    'linear-gradient(135deg,#00c6ff,#0072ff)',
    'linear-gradient(135deg,#7bdff6,#b49cff)'
  ];

  return (
    <Layout>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4" component="h2">Employee Dashboard</Typography>
        <Box>
          <Button variant="contained" onClick={() => navigate('/apply')} sx={{ mr: 1 }}>Request Leave</Button>
          <Button variant="outlined" onClick={() => navigate('/history')}>View Requests</Button>
        </Box>
      </Box>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 4, background: gradients[0], color: '#fff' }}>
              <Typography variant="subtitle1">Leave Balance</Typography>
              <Typography variant="h4">{stats?.leaveBalance ?? '-'}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 4, background: gradients[1], color: '#fff' }}>
              <Typography variant="subtitle1">Used (days)</Typography>
              <Typography variant="h4">{stats?.usedDays ?? stats?.usedLeaves ?? '-'}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 4, background: gradients[2], color: '#fff' }}>
              <Typography variant="subtitle1">Pending</Typography>
              <Typography variant="h4">{stats?.pendingRequests ?? '-'}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 4, background: gradients[3], color: '#fff' }}>
              <Typography variant="subtitle1">Approved</Typography>
              <Typography variant="h4">{stats?.approvedLeaves ?? '-'}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Layout>
  );
}
