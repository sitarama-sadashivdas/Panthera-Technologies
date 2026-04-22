import React, { useState } from 'react';
import Layout from '../components/Layout';
import LeaveForm from '../components/LeaveForm';
import api from '../api/api';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';

export default function ApplyLeavePage(){
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });

  const onSubmit = async (data) => {
    try {
      await api.post('/leaves', data);
      setSnack({ open: true, message: 'Leave application submitted successfully!', severity: 'success' });
      setTimeout(() => window.location.reload(), 2000);
    } catch (err) {
      setSnack({ open: true, message: err.response?.data?.message || 'Failed to submit', severity: 'error' });
    }
  };

  return (
    <Layout>
      <Typography variant="h4" component="h2" sx={{ mb: 1, background: 'linear-gradient(90deg,#6D28D9,#06B6D4)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700 }}>
        Request Leave
      </Typography>
      <Typography variant="body2" sx={{ mb: 3, color: '#666' }}>
        Submit a new leave request. Fill in all required details.
      </Typography>
      <LeaveForm onSubmit={onSubmit} />
      <Snackbar open={snack.open} autoHideDuration={5000} onClose={() => setSnack({...snack, open: false})}>
        <Alert onClose={() => setSnack({...snack, open: false})} severity={snack.severity} sx={{ width: '100%' }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </Layout>
  );
}
