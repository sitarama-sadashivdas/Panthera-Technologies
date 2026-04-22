import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link as RouterLink } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';

export default function RegisterPage() {
  const { register } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({ name, email, password });
      setLoading(false);
      nav('/employee');
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #f6f8ff 0%, #eef6ff 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', py: 4 }}>
      <Container maxWidth="xs">
        <Card sx={{ borderRadius: 3, boxShadow: '0 10px 40px rgba(20,20,50,0.15)', overflow: 'hidden' }}>
          <Box sx={{ background: 'linear-gradient(90deg, #FB7185, #FB923C)', py: 3, px: 3, color: '#fff', textAlign: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>Create Account</Typography>
            <Typography variant="body2">Join us to manage your leave requests</Typography>
          </Box>
          <CardContent sx={{ p: 4 }}>
            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
            <form onSubmit={submit}>
              <TextField
                label="Full Name"
                fullWidth
                sx={{ mb: 2 }}
                value={name}
                onChange={e => setName(e.target.value)}
                disabled={loading}
                variant="outlined"
              />
              <TextField
                label="Email Address"
                fullWidth
                type="email"
                sx={{ mb: 2 }}
                value={email}
                onChange={e => setEmail(e.target.value)}
                disabled={loading}
                variant="outlined"
              />
              <TextField
                label="Password"
                fullWidth
                type="password"
                sx={{ mb: 3 }}
                value={password}
                onChange={e => setPassword(e.target.value)}
                disabled={loading}
                variant="outlined"
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  background: 'linear-gradient(90deg, #FB7185, #FB923C)',
                  color: '#fff',
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                  mb: 2,
                  '&:hover': { background: 'linear-gradient(90deg, #f45f76, #f77e3b)' }
                }}
                disabled={loading}
              >
                {loading ? 'Creating account...' : 'Sign Up'}
              </Button>
            </form>

            <Box sx={{ textAlign: 'center', mt: 2 }}>
              <Typography variant="body2" sx={{ color: '#666' }}>
                Already have an account?{' '}
                <Link component={RouterLink} to="/login" sx={{ color: '#FB7185', fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                  Sign in
                </Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
