import React, { useState, useEffect } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableContainer from '@mui/material/TableContainer';
import Paper from '@mui/material/Paper';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Chip from '@mui/material/Chip';
import api from '../api/api';

const getStatusColor = (status) => {
  switch(status) {
    case 'Approved': return { bg: 'rgba(16,185,129,0.12)', color: '#10B981', label: '✓ Approved' };
    case 'Rejected': return { bg: 'rgba(239,68,68,0.12)', color: '#EF4444', label: '✕ Rejected' };
    default: return { bg: 'rgba(245,158,11,0.12)', color: '#F59E0B', label: '⏳ Pending' };
  }
};

export default function LeavesTable({ leaves }) {
  const [rows, setRows] = useState(leaves || []);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [comment, setComment] = useState('');
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => { setRows(leaves || []); }, [leaves]);

  const openDetails = (leave) => {
    setSelected(leave);
    setOpen(true);
  };

  const close = () => { setOpen(false); setSelected(null); setComment(''); };

  const submitComment = async () => {
    if (!selected || !comment.trim()) return setSnack({ open: true, message: 'Comment required', severity: 'error' });
    try {
      const res = await api.post(`/leaves/${selected._id}/comments`, { text: comment });
      const updated = res.data.leave;
      setRows(prev => prev.map(r => r._id === updated._id ? updated : r));
      setSnack({ open: true, message: 'Comment added', severity: 'success' });
      setComment('');
      setSelected(updated);
    } catch (err) {
      setSnack({ open: true, message: err.response?.data?.message || 'Failed', severity: 'error' });
    }
  };

  return (
    <>
      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(20,20,50,0.08)' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ background: 'linear-gradient(90deg, rgba(109,40,217,0.08), rgba(6,182,212,0.08))' }}>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Date Applied</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Dates</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Days</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Reason</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Admin Remarks</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((l, idx) => {
              const statusInfo = getStatusColor(l.status);
              return (
                <TableRow
                  key={l._id}
                  hover
                  sx={{
                    cursor: 'pointer',
                    transition: 'all 200ms ease',
                    borderLeft: '3px solid transparent',
                    '&:hover': {
                      background: 'rgba(109,40,217,0.04)',
                      borderLeft: `3px solid ${statusInfo.color}`
                    },
                    '&:nth-of-type(even)': {
                      background: 'rgba(255,255,255,0.5)'
                    }
                  }}
                  onClick={() => openDetails(l)}
                >
                  <TableCell sx={{ py: 2, color: '#666' }}>{new Date(l.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell sx={{ py: 2, fontSize: '0.9rem' }}>
                    {new Date(l.startDate).toLocaleDateString()} - {new Date(l.endDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell sx={{ py: 2, fontWeight: 500 }}>{l.type}</TableCell>
                  <TableCell sx={{ py: 2, fontWeight: 600, color: '#6D28D9' }}>{l.days}</TableCell>
                  <TableCell sx={{ py: 2, color: '#666' }}>{l.reason || '—'}</TableCell>
                  <TableCell sx={{ py: 2 }}>
                    <Chip
                      label={statusInfo.label}
                      sx={{
                        background: statusInfo.bg,
                        color: statusInfo.color,
                        fontWeight: 600,
                        fontSize: '0.85rem'
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ py: 2, color: '#666', fontSize: '0.9rem' }}>{l.adminRemarks || '—'}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={close} fullWidth maxWidth="sm">
        <DialogTitle sx={{ background: 'linear-gradient(90deg, rgba(109,40,217,0.08), rgba(6,182,212,0.08))', fontWeight: 700 }}>
          Leave Details
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          {selected && (
            <>
              <div style={{ marginBottom: 16 }}>
                <strong style={{ color: '#6D28D9' }}>Dates:</strong>
                <div style={{ marginTop: 4, color: '#666' }}>
                  {new Date(selected.startDate).toLocaleDateString()} - {new Date(selected.endDate).toLocaleDateString()}
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <strong style={{ color: '#6D28D9' }}>Details:</strong>
                <div style={{ marginTop: 4, color: '#666' }}>
                  Type: <strong>{selected.type}</strong> | Days: <strong>{selected.days}</strong>
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <strong style={{ color: '#6D28D9' }}>Reason:</strong>
                <div style={{ marginTop: 4, color: '#666' }}>{selected.reason || '—'}</div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <strong style={{ color: '#6D28D9' }}>Status:</strong>
                <div style={{ marginTop: 4 }}>
                  <Chip label={getStatusColor(selected.status).label} sx={{ background: getStatusColor(selected.status).bg, color: getStatusColor(selected.status).color, fontWeight: 600 }} />
                </div>
              </div>

              <div style={{ marginTop: 24 }}>
                <strong style={{ color: '#6D28D9' }}>Comments ({(selected.comments || []).length})</strong>
                <List sx={{ mt: 1, mb: 2, background: 'rgba(109,40,217,0.04)', borderRadius: 1, p: 1 }}>
                  {(selected.comments || []).length === 0 ? (
                    <div style={{ padding: 8, color: '#999', fontSize: '0.9rem' }}>No comments yet</div>
                  ) : (
                    (selected.comments || []).map((c, idx) => (
                      <ListItem key={idx} alignItems="flex-start" sx={{ py: 1 }}>
                        <ListItemText
                          primary={<span style={{ color: '#333', fontWeight: 500 }}>{c.text}</span>}
                          secondary={<span style={{ fontSize: '0.8rem', color: '#999' }}>{c.user?.name ? `${c.user.name}` : 'System'} • {c.role}</span>}
                        />
                      </ListItem>
                    ))
                  )}
                </List>
              </div>

              <TextField
                label="Add comment"
                fullWidth
                multiline
                minRows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your comment here..."
              />
            </>
          )}
        </DialogContent>
        <DialogActions sx={{ pt: 2 }}>
          <Button onClick={close}>Close</Button>
          <Button variant="contained" onClick={submitComment} sx={{ background: 'linear-gradient(90deg, #6D28D9, #06B6D4)' }}>
            Add Comment
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snack.open} autoHideDuration={4000} onClose={() => setSnack({...snack, open: false})}>
        <Alert onClose={() => setSnack({...snack, open: false})} severity={snack.severity} sx={{ width: '100%' }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </>
  );
}
