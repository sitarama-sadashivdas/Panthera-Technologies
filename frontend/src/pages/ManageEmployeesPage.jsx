import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../api/api';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import TableContainer from '@mui/material/TableContainer';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

export default function ManageEmployeesPage(){
  const [users, setUsers] = useState([]);
  const [addOpen, setAddOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'employee' });
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [addSubmitting, setAddSubmitting] = useState(false);

  useEffect(()=>{ load(); },[]);
  const load = ()=> api.get('/admin/employees').then(res=>setUsers(res.data)).catch(()=>{});

  const addUser = async () => {
    setAddSubmitting(true);
    try {
      await api.post('/admin/employees', newUser);
      setSnack({ open: true, message: 'Employee added successfully', severity: 'success' });
      setAddOpen(false);
      setNewUser({ name: '', email: '', password: '', role: 'employee' });
      load();
    } catch (err) {
      setSnack({ open: true, message: err.response?.data?.message || 'Add failed', severity: 'error' });
    } finally {
      setAddSubmitting(false);
    }
  };

  const confirmDelete = (user) => { setDeleteTarget(user); };
  const cancelDelete = () => { setDeleteTarget(null); };
  const doDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/admin/employees/${deleteTarget._id}`);
      setSnack({ open: true, message: 'Employee deleted', severity: 'success' });
      setDeleteTarget(null);
      load();
    } catch (err) {
      setSnack({ open: true, message: err.response?.data?.message || 'Delete failed', severity: 'error' });
    }
  };

  return (
    <Layout>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" component="h2" sx={{ mb: 1, background: 'linear-gradient(90deg,#6D28D9,#06B6D4)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700 }}>
            Manage Employees
          </Typography>
          <Typography variant="body2" sx={{ color: '#666' }}>
            View all employees and manage leave balances.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setAddOpen(true)}
          sx={{
            background: 'linear-gradient(90deg, #6D28D9, #06B6D4)',
            color: '#fff',
            transition: 'all 200ms ease',
            '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 8px 20px rgba(109,40,217,0.3)' }
          }}
        >
          Add Employee
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(20,20,50,0.08)' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ background: 'linear-gradient(90deg, rgba(109,40,217,0.08), rgba(6,182,212,0.08))' }}>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Role</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Leave Balance</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Last Note</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#1a1a1a', py: 2 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4, color: '#999' }}>
                  No employees found
                </TableCell>
              </TableRow>
            ) : (
              users.map((u, idx) => (
                <TableRow
                  key={u._id}
                  sx={{
                    transition: 'all 200ms ease',
                    borderLeft: '3px solid transparent',
                    '&:hover': {
                      background: 'rgba(109,40,217,0.04)',
                      borderLeft: '3px solid #6D28D9'
                    },
                    '&:nth-of-type(even)': {
                      background: 'rgba(255,255,255,0.5)'
                    }
                  }}
                >
                  <TableCell sx={{ py: 2, fontWeight: 600 }}>{u.name}</TableCell>
                  <TableCell sx={{ py: 2, color: '#666', fontSize: '0.9rem' }}>{u.email}</TableCell>
                  <TableCell sx={{ py: 2 }}>
                    <Chip
                      label={u.role === 'admin' ? '👨‍💼 Admin' : '👤 Employee'}
                      size="small"
                      sx={{
                        background: u.role === 'admin' ? 'rgba(109,40,217,0.12)' : 'rgba(6,182,212,0.12)',
                        color: u.role === 'admin' ? '#6D28D9' : '#06B6D4',
                        fontWeight: 600
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ py: 2, fontWeight: 700, color: '#6D28D9', fontSize: '1.1rem' }}>
                    {typeof u.leaveBalance !== 'undefined' ? u.leaveBalance : '-'}
                  </TableCell>
                  <TableCell sx={{ py: 2, color: '#666', fontSize: '0.9rem' }}>
                    {u.lastLeaveComment ? u.lastLeaveComment.substring(0, 40) + (u.lastLeaveComment.length > 40 ? '...' : '') : '—'}
                  </TableCell>
                  <TableCell sx={{ py: 2 }}>
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<DeleteIcon />}
                      onClick={() => confirmDelete(u)}
                      sx={{
                        background: 'linear-gradient(90deg, #EF4444, #F87171)',
                        color: '#fff',
                        fontSize: '0.75rem',
                        transition: 'all 200ms ease',
                        '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 4px 12px rgba(239,68,68,0.3)' }
                      }}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={addOpen} onClose={() => setAddOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ background: 'linear-gradient(90deg, rgba(109,40,217,0.08), rgba(6,182,212,0.08))', fontWeight: 700 }}>
          Add New Employee
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <TextField
            label="Full Name"
            fullWidth
            value={newUser.name}
            onChange={(e) => setNewUser({...newUser, name: e.target.value})}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Email Address"
            fullWidth
            value={newUser.email}
            onChange={(e) => setNewUser({...newUser, email: e.target.value})}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            value={newUser.password}
            onChange={(e) => setNewUser({...newUser, password: e.target.value})}
          />
        </DialogContent>
        <DialogActions sx={{ pt: 2 }}>
          <Button onClick={() => setAddOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={addUser}
            disabled={addSubmitting}
            sx={{ background: 'linear-gradient(90deg, #6D28D9, #06B6D4)' }}
          >
            {addSubmitting ? 'Adding...' : 'Add Employee'}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={!!deleteTarget} onClose={cancelDelete} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: 700, background: 'linear-gradient(90deg, rgba(239,68,68,0.08), rgba(248,113,113,0.08))' }}>
          Confirm Delete
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Typography variant="body2">
            Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ pt: 2 }}>
          <Button onClick={cancelDelete}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={doDelete}
            sx={{ background: 'linear-gradient(90deg, #EF4444, #F87171)' }}
          >
            Delete Employee
          </Button>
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
