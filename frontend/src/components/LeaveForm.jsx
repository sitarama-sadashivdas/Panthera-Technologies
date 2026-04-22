import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

const types = ['Casual','Sick','Paid','Emergency'];

export default function LeaveForm({ onSubmit }) {
  const [form, setForm] = useState({ type: 'Casual', startDate: '', endDate: '', reason: '' });
  const [days, setDays] = useState(0);
  const [loading, setLoading] = useState(false);

  const calcDays = (s,e) => {
    if (!s || !e) return 0;
    const diff = Math.ceil((new Date(e) - new Date(s)) / (1000*60*60*24)) + 1;
    return diff > 0 ? diff : 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    setForm(next);
    if (name === 'startDate' || name === 'endDate') {
      setDays(calcDays(next.startDate || form.startDate, next.endDate || form.endDate));
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(form);
    } finally {
      setLoading(false);
    }
  };

  const isComplete = form.type && form.startDate && form.endDate && form.reason && days > 0;
  const completionPercent = (Object.values(form).filter(v => v).length / 4) * 100;

  return (
    <Card sx={{ maxWidth: 700, borderRadius: 3, overflow: 'hidden' }}>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>Form Progress</Typography>
          <LinearProgress variant="determinate" value={completionPercent} sx={{ height: 6, borderRadius: 3, background: 'rgba(109,40,217,0.1)' }} />
        </Box>

        <form onSubmit={submit}>
          <Stack spacing={3}>
            <TextField
              select
              label="Leave Type"
              name="type"
              value={form.type}
              onChange={handleChange}
              disabled={loading}
              fullWidth
            >
              {types.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
            </TextField>

            <TextField
              type="date"
              label="Start Date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              disabled={loading}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />

            <TextField
              type="date"
              label="End Date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              disabled={loading}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />

            <TextField
              label="Reason / Description"
              name="reason"
              value={form.reason}
              onChange={handleChange}
              disabled={loading}
              multiline
              rows={3}
              placeholder="Briefly describe your leave request..."
              fullWidth
            />

            {days > 0 && (
              <Card sx={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(52,211,153,0.08))', border: '1px solid rgba(16,185,129,0.2)' }}>
                <CardContent sx={{ py: 2 }}>
                  <Typography variant="body2" sx={{ color: '#10B981', fontWeight: 600 }}>
                    📅 Duration: {days} day{days !== 1 ? 's' : ''} selected
                  </Typography>
                </CardContent>
              </Card>
            )}

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={loading || !isComplete}
              sx={{
                background: 'linear-gradient(90deg, #6D28D9, #06B6D4)',
                color: '#fff',
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
                opacity: !isComplete ? 0.6 : 1,
                cursor: !isComplete ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Submitting...' : '✓ Submit Request'}
            </Button>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
}
