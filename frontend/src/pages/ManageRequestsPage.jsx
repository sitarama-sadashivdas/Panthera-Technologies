import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../api/api';
import Button from '@mui/material/Button';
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
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const getStatusChip = (status) => {
  switch(status) {
    case 'Approved': return { label: '✓ Approved', bg: 'rgba(16,185,129,0.12)', color: '#10B981' };
    case 'Rejected': return { label: '✕ Rejected', bg: 'rgba(239,68,68,0.12)', color: '#EF4444' };
    default: return { label: '⏳ Pending', bg: 'rgba(245,158,11,0.12)', color: '#F59E0B' };
  }
};

export default function ManageRequestsPage(){
  const [leaves, setLeaves] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [actionType, setActionType] = useState('');
  const [remarks, setRemarks] = useState('');
  const [newComment, setNewComment] = useState('');
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });
  const [submitting, setSubmitting] = useState(false);
  const [loadingDialog, setLoadingDialog] = useState(false);
  const [viewOnly, setViewOnly] = useState(false);

  useEffect(()=>{ load(); },[]);
  const load = ()=> api.get('/admin/leaves').then(res=>setLeaves(res.data)).catch(()=>{});

  const openDecisionDialog = async (leave, action, viewOnlyMode = false) => {
    setLoadingDialog(true);
    try {
      // Fetch full leave details with comments
      const res = await api.get(`/leaves/${leave._id}`);
      setSelectedLeave(res.data);
      setActionType(action);
      setRemarks('');
      setNewComment('');
      setViewOnly(viewOnlyMode);
      setDialogOpen(true);
    } catch (err) {
      setSnack({ open: true, message: 'Failed to load leave details', severity: 'error' });
    } finally {
      setLoadingDialog(false);
    }
  };

  const closeDialog = () => { setDialogOpen(false); setSelectedLeave(null); setActionType(''); setRemarks(''); setNewComment(''); setViewOnly(false); };

  const addComment = async () => {
    if (!selectedLeave || !newComment.trim()) return setSnack({ open: true, message: 'Comment required', severity: 'error' });
    try {
      const res = await api.post(`/leaves/${selectedLeave._id}/comments`, { text: newComment });
      setSelectedLeave(res.data.leave);
      setNewComment('');
      setSnack({ open: true, message: 'Comment added', severity: 'success' });
    } catch (err) {
      setSnack({ open: true, message: err.response?.data?.message || 'Failed to add comment', severity: 'error' });
    }
  };

  const submitDecision = async () => {
    if (!selectedLeave) return;
    setSubmitting(true);
    try {
      const res = await api.put(`/admin/leaves/${selectedLeave._id}`, { status: actionType, adminRemarks: remarks });
      const updated = res.data.leave;
      setLeaves(prev => prev.map(l => l._id === selectedLeave._id ? ({ ...l, status: updated.status, adminRemarks: updated.adminRemarks, comments: updated.comments }) : l));
      setSnack({ open: true, message: 'Updated successfully', severity: 'success' });
      closeDialog();
    } catch (err) {
      setSnack({ open: true, message: err.response?.data?.message || 'Update failed', severity: 'error' });
    } finally { setSubmitting(false); }
  };

  return (
    <Layout>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h2" sx={{ mb: 1, background: 'linear-gradient(90deg,#6D28D9,#06B6D4)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700 }}>
          Manage Leave Requests
        </Typography>
        <Typography variant="body2" sx={{ color: '#666' }}>
          Review and approve/reject employee leave requests.
        </Typography>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(20,20,50,0.08)' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ background: 'linear-gradient(90deg, rgba(109,40,217,0.08), rgba(6,182,212,0.08))' }}>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Employee</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Balance</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Dates</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Days</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Reason</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {leaves.map(l=> {
              const statusInfo = getStatusChip(l.status);
              return (
                <TableRow
                  key={l._id}
                  sx={{
                    transition: 'all 200ms ease',
                    borderLeft: '3px solid transparent',
                    '&:hover': {
                      background: 'rgba(109,40,217,0.04)',
                      borderLeft: `3px solid #6D28D9`
                    },
                    '&:nth-of-type(even)': {
                      background: 'rgba(255,255,255,0.5)'
                    }
                  }}
                >
                  <TableCell sx={{ py: 2, fontWeight: 500 }}>{l.user?.name}</TableCell>
                  <TableCell sx={{ py: 2, fontWeight: 600, color: '#6D28D9' }}>{typeof l.user?.leaveBalance !== 'undefined' ? l.user.leaveBalance : '-'}</TableCell>
                  <TableCell sx={{ py: 2, fontSize: '0.9rem', color: '#666' }}>
                    {new Date(l.startDate).toLocaleDateString()} - {new Date(l.endDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell sx={{ py: 2 }}>{l.type}</TableCell>
                  <TableCell sx={{ py: 2, fontWeight: 600, color: '#6D28D9' }}>{l.days}</TableCell>
                  <TableCell sx={{ py: 2, color: '#666' }}>{l.reason || '—'}</TableCell>
                  <TableCell sx={{ py: 2 }}>
                    <Chip label={statusInfo.label} sx={{ background: statusInfo.bg, color: statusInfo.color, fontWeight: 600, fontSize: '0.85rem' }} />
                  </TableCell>
                  <TableCell sx={{ py: 2 }}>
                    {l.status === 'Pending' ? (
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          size="small"
                          variant="contained"
                          startIcon={<CheckIcon />}
                          onClick={() => openDecisionDialog(l, 'Approved')}
                          sx={{
                            background: 'linear-gradient(90deg, #10B981, #34D399)',
                            color: '#fff',
                            fontSize: '0.75rem',
                            py: 0.5,
                            transition: 'all 200ms ease',
                            '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 4px 12px rgba(16,185,129,0.3)' }
                          }}
                        >
                          Approve
                        </Button>
                        <Button
                          size="small"
                          variant="contained"
                          startIcon={<CloseIcon />}
                          onClick={() => openDecisionDialog(l, 'Rejected')}
                          sx={{
                            background: 'linear-gradient(90deg, #EF4444, #F87171)',
                            color: '#fff',
                            fontSize: '0.75rem',
                            py: 0.5,
                            transition: 'all 200ms ease',
                            '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 4px 12px rgba(239,68,68,0.3)' }
                          }}
                        >
                          Reject
                        </Button>
                      </Box>
                    ) : (
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => openDecisionDialog(l, l.status, true)}
                        sx={{
                          color: '#6D28D9',
                          borderColor: '#6D28D9',
                          fontSize: '0.75rem',
                          py: 0.5,
                          transition: 'all 200ms ease',
                          '&:hover': { background: 'rgba(109,40,217,0.08)', transform: 'translateY(-2px)' }
                        }}
                      >
                        View Details
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={dialogOpen} onClose={closeDialog} fullWidth maxWidth="sm">
        <DialogTitle sx={{ background: 'linear-gradient(90deg, rgba(109,40,217,0.08), rgba(6,182,212,0.08))', fontWeight: 700 }}>
          {actionType} Leave Request
        </DialogTitle>
        <DialogContent sx={{ pt: 3, maxHeight: '70vh', overflow: 'auto' }}>
          {selectedLeave && (
            <>
              <Box sx={{ mb: 3, pb: 2, borderBottom: '1px solid #eee' }}>
                <Typography variant="subtitle2" sx={{ color: '#6D28D9', fontWeight: 700, mb: 1 }}>
                  Leave Details
                </Typography>
                <Box sx={{ ml: 1 }}>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Employee:</strong> {selectedLeave.user?.name}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Dates:</strong> {new Date(selectedLeave.startDate).toLocaleDateString()} - {new Date(selectedLeave.endDate).toLocaleDateString()}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Type:</strong> {selectedLeave.type} | <strong>Days:</strong> {selectedLeave.days}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Reason:</strong> {selectedLeave.reason || '—'}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ mb: 3, pb: 2, borderBottom: '1px solid #eee' }}>
                <Typography variant="subtitle2" sx={{ color: '#6D28D9', fontWeight: 700, mb: 1 }}>
                  Comments & Discussion ({(selectedLeave.comments || []).length})
                </Typography>
                <List sx={{ p: 1, background: 'rgba(109,40,217,0.04)', borderRadius: 1, maxHeight: 250, overflow: 'auto', mb: 2 }}>
                  {(selectedLeave.comments || []).length === 0 ? (
                    <Typography variant="body2" sx={{ p: 1, color: '#999', textAlign: 'center' }}>
                      No comments yet
                    </Typography>
                  ) : (
                    (selectedLeave.comments || []).map((c, idx) => (
                      <ListItem key={idx} alignItems="flex-start" sx={{ py: 1 }}>
                        <ListItemText
                          primary={<span style={{ color: '#333', fontWeight: 500, fontSize: '0.95rem' }}>{c.text}</span>}
                          secondary={<span style={{ fontSize: '0.75rem', color: '#999' }}>{c.user?.name || 'System'} • {c.role}</span>}
                        />
                      </ListItem>
                    ))
                  )}
                </List>

                <Typography variant="caption" sx={{ color: '#6D28D9', fontWeight: 600, display: 'block', mb: 1 }}>
                  Add Comment
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <TextField
                    size="small"
                    placeholder="Add your comment..."
                    fullWidth
                    multiline
                    minRows={2}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    sx={{ flex: 1 }}
                    disabled={viewOnly}
                  />
                  <Button
                    variant="contained"
                    size="small"
                    onClick={addComment}
                    disabled={viewOnly}
                    sx={{
                      background: 'linear-gradient(90deg, #6D28D9, #06B6D4)',
                      color: '#fff',
                      alignSelf: 'flex-start',
                      mt: 0.5
                    }}
                  >
                    Add
                  </Button>
                </Box>
              </Box>

              {!viewOnly && (
                <>
                  <Typography variant="subtitle2" sx={{ color: '#6D28D9', fontWeight: 700, mb: 2 }}>
                    Your Decision
                  </Typography>
                  <TextField
                    label="Admin Remarks (optional)"
                    type="text"
                    fullWidth
                    multiline
                    minRows={3}
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Add notes about this decision..."
                  />
                </>
              )}
            </>
          )}
        </DialogContent>
        <DialogActions sx={{ pt: 2 }}>
          <Button onClick={closeDialog} disabled={submitting}>{viewOnly ? 'Close' : 'Cancel'}</Button>
          {!viewOnly && (
            <Button
              onClick={submitDecision}
              variant="contained"
              disabled={submitting}
              sx={{
                background: actionType === 'Approved' ? 'linear-gradient(90deg, #10B981, #34D399)' : 'linear-gradient(90deg, #EF4444, #F87171)'
              }}
            >
              {submitting ? 'Processing...' : actionType}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      <Snackbar open={snack.open} autoHideDuration={4000} onClose={() => setSnack({...snack, open: false})}>
        <Alert onClose={() => setSnack({...snack, open: false})} severity={snack.severity} sx={{ width: '100%' }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </Layout>
  );
}
