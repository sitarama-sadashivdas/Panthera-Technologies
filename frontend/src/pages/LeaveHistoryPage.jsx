import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../api/api';
import LeavesTable from '../components/LeavesTable';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function LeaveHistoryPage(){
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/leaves/me')
      .then(res => {
        setLeaves(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h2" sx={{ mb: 1, background: 'linear-gradient(90deg,#6D28D9,#06B6D4)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700 }}>
          My Leave Requests
        </Typography>
        <Typography variant="body2" sx={{ color: '#666' }}>
          View all your leave requests, their status, and admin comments.
        </Typography>
      </Box>
      {loading ? (
        <Typography variant="body2" sx={{ color: '#999', textAlign: 'center', py: 4 }}>
          Loading requests...
        </Typography>
      ) : leaves.length === 0 ? (
        <Typography variant="body2" sx={{ color: '#999', textAlign: 'center', py: 4 }}>
          No leave requests yet. Click "Request Leave" to submit one.
        </Typography>
      ) : (
        <LeavesTable leaves={leaves} />
      )}
    </Layout>
  );
}
