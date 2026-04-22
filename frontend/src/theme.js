import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#6D28D9', contrastText: '#fff' },
    secondary: { main: '#FB7185', contrastText: '#fff' },
    info: { main: '#06B6D4', contrastText: '#fff' },
    success: { main: '#10B981', contrastText: '#fff' },
    warning: { main: '#F59E0B' },
    background: { default: '#f6f8ff' }
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Segoe UI', Arial, sans-serif",
    h2: { fontWeight: 700, fontSize: '2rem' },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    body1: { lineHeight: 1.6 },
    body2: { lineHeight: 1.5 }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background: 'linear-gradient(135deg,#f6f8ff 0%, #eef6ff 100%)',
          minHeight: '100vh'
        },
        '::selection': {
          background: 'rgba(109,40,217,0.2)'
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 10,
          fontWeight: 600,
          transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
          '&:active': { transform: 'scale(0.98)' }
        },
        containedPrimary: {
          background: 'linear-gradient(90deg,#6D28D9,#06B6D4)',
          color: '#fff',
          boxShadow: '0 4px 15px rgba(109, 40, 217, 0.3)',
          '&:hover': {
            background: 'linear-gradient(90deg,#5b21b6,#06a3c6)',
            boxShadow: '0 8px 25px rgba(109, 40, 217, 0.4)',
            transform: 'translateY(-2px)'
          }
        },
        containedSecondary: {
          background: 'linear-gradient(90deg,#FB7185,#FB923C)',
          color: '#fff',
          boxShadow: '0 4px 15px rgba(251, 113, 133, 0.3)',
          '&:hover': {
            background: 'linear-gradient(90deg,#f45f76,#f77e3b)',
            boxShadow: '0 8px 25px rgba(251, 113, 133, 0.4)',
            transform: 'translateY(-2px)'
          }
        },
        containedSuccess: {
          background: 'linear-gradient(90deg,#10B981,#34D399)',
          color: '#fff',
          boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)',
          '&:hover': {
            boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)',
            transform: 'translateY(-2px)'
          }
        },
        outlinedPrimary: {
          borderColor: '#6D28D9',
          color: '#6D28D9',
          '&:hover': {
            background: 'rgba(109, 40, 217, 0.04)',
            borderColor: '#5b21b6'
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 6px 20px rgba(20,20,50,0.08)',
          transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
          border: '1px solid rgba(255,255,255,0.5)',
          '&:hover': {
            transform: 'translateY(-8px) scale(1.02)',
            boxShadow: '0 20px 50px rgba(20,20,50,0.15)'
          }
        }
      }
    },
    MuiCardActionArea: {
      styleOverrides: {
        root: {
          transition: 'all 300ms ease',
          '&:hover': { background: 'rgba(109, 40, 217, 0.04)' }
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 20px rgba(20,20,50,0.08)',
          backdropFilter: 'blur(10px)',
          background: 'rgba(255,255,255,0.08)'
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          background: 'linear-gradient(90deg, rgba(109,40,217,0.08), rgba(6,182,212,0.08))',
          fontWeight: 600,
          transition: 'all 200ms ease'
        },
        body: {
          transition: 'all 200ms ease',
          '&:hover': { background: 'rgba(109, 40, 217, 0.04)' }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(180deg, rgba(255,255,255,0.92), rgba(250,250,255,0.95))',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.5)',
          transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)'
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            transition: 'all 200ms ease',
            '&:hover': {
              borderColor: '#6D28D9'
            },
            '&.Mui-focused': {
              boxShadow: '0 0 0 3px rgba(109, 40, 217, 0.1)',
              borderColor: '#6D28D9'
            }
          }
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          backdropFilter: 'blur(8px)'
        }
      }
    }
  }
});

export default theme;
