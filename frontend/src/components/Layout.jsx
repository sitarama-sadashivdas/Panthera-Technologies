import React from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Navbar from './Navbar';
import Paper from '@mui/material/Paper';

export default function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <Container maxWidth="lg">
        <Box sx={{ mt: 4, mb: 4, animation: 'fadeInUp 600ms ease' }}>
          <Paper elevation={0} sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.5)',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 14px 40px rgba(20,20,50,0.12)'
            }
          }}>
            {children}
          </Paper>
        </Box>
      </Container>
    </div>
  );
}
