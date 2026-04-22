import React, { useContext } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { AuthContext } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();
  const handleLogout = () => { logout(); nav('/login'); };

  return (
    <AppBar
      position="static"
      sx={{
        background: '#fff',
        boxShadow: '0 4px 20px rgba(20,20,50,0.08)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(109,40,217,0.1)'
      }}
    >
      <Toolbar sx={{ py: 1 }}>
        <Typography
          variant="h6"
          component="div"
          sx={{
            flexGrow: 1,
            fontWeight: 700,
            background: 'linear-gradient(90deg, #6D28D9, #06B6D4)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '1.3rem',
            letterSpacing: -0.5,
            transition: 'all 200ms ease',
            '&:hover': { filter: 'brightness(1.1)' }
          }}
        >
          🎯 Leave Management
        </Typography>

        {user ? (
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            {user.role === 'employee' && (
              <>
                <Button
                  variant="contained"
                  component={Link}
                  to="/apply"
                  sx={{
                    background: 'linear-gradient(90deg, #6D28D9, #06B6D4)',
                    color: '#fff',
                    fontSize: '0.85rem',
                    transition: 'all 200ms ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 12px rgba(109,40,217,0.3)'
                    }
                  }}
                >
                  + Request Leave
                </Button>
                <Button
                  variant="text"
                  component={Link}
                  to="/history"
                  sx={{
                    color: '#6D28D9',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    transition: 'all 200ms ease',
                    '&:hover': {
                      background: 'rgba(109,40,217,0.08)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  My Requests
                </Button>
              </>
            )}

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 2, pl: 2, borderLeft: '1px solid rgba(109,40,217,0.1)' }}>
              <Typography variant="body2" sx={{ color: '#333', fontWeight: 600, fontSize: '0.9rem' }}>
                {user.name}
              </Typography>
              <Button
                variant="outlined"
                onClick={handleLogout}
                sx={{
                  color: '#6D28D9',
                  borderColor: '#6D28D9',
                  fontSize: '0.85rem',
                  transition: 'all 200ms ease',
                  '&:hover': {
                    background: 'rgba(109,40,217,0.08)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                Logout
              </Button>
            </Box>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button color="inherit" component={Link} to="/login" sx={{ color: '#6D28D9', fontWeight: 600, transition: 'all 200ms ease', '&:hover': { background: 'rgba(109,40,217,0.08)' } }}>
              Login
            </Button>
            <Button color="inherit" component={Link} to="/register" sx={{ color: '#6D28D9', fontWeight: 600, transition: 'all 200ms ease', '&:hover': { background: 'rgba(109,40,217,0.08)' } }}>
              Register
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
