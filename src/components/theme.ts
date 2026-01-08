import type { ThemeOptions } from "@mui/material";

// Shared theme tokens
const sharedTheme: ThemeOptions = {
  spacing: 8,
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 4px rgba(0, 0, 0, 0.04)',
    '0 4px 16px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)',
    '0 8px 24px rgba(0, 0, 0, 0.16), 0 4px 12px rgba(0, 0, 0, 0.12)',
    '0 12px 32px rgba(0, 0, 0, 0.2), 0 8px 16px rgba(0, 0, 0, 0.16)',
    '0 16px 48px rgba(0, 0, 0, 0.24), 0 12px 24px rgba(0, 0, 0, 0.2)',
    '0 20px 56px rgba(0, 0, 0, 0.28), 0 16px 32px rgba(0, 0, 0, 0.24)',
    '0 24px 64px rgba(0, 0, 0, 0.32), 0 20px 40px rgba(0, 0, 0, 0.28)',
    '0 28px 72px rgba(0, 0, 0, 0.36), 0 24px 48px rgba(0, 0, 0, 0.32)',
    '0 32px 80px rgba(0, 0, 0, 0.4), 0 28px 56px rgba(0, 0, 0, 0.36)',
    '0 36px 88px rgba(0, 0, 0, 0.44), 0 32px 64px rgba(0, 0, 0, 0.4)',
    '0 40px 96px rgba(0, 0, 0, 0.48), 0 36px 72px rgba(0, 0, 0, 0.44)',
    '0 44px 104px rgba(0, 0, 0, 0.52), 0 40px 80px rgba(0, 0, 0, 0.48)',
    '0 48px 112px rgba(0, 0, 0, 0.56), 0 44px 88px rgba(0, 0, 0, 0.52)',
    '0 52px 120px rgba(0, 0, 0, 0.6), 0 48px 96px rgba(0, 0, 0, 0.56)',
    '0 56px 128px rgba(0, 0, 0, 0.64), 0 52px 104px rgba(0, 0, 0, 0.6)',
    '0 60px 136px rgba(0, 0, 0, 0.68), 0 56px 112px rgba(0, 0, 0, 0.64)',
    '0 64px 144px rgba(0, 0, 0, 0.72), 0 60px 120px rgba(0, 0, 0, 0.68)',
    '0 68px 152px rgba(0, 0, 0, 0.76), 0 64px 128px rgba(0, 0, 0, 0.72)',
    '0 72px 160px rgba(0, 0, 0, 0.8), 0 68px 136px rgba(0, 0, 0, 0.76)',
    '0 76px 168px rgba(0, 0, 0, 0.84), 0 72px 144px rgba(0, 0, 0, 0.8)',
    '0 80px 176px rgba(0, 0, 0, 0.88), 0 76px 152px rgba(0, 0, 0, 0.84)',
    '0 84px 184px rgba(0, 0, 0, 0.92), 0 80px 160px rgba(0, 0, 0, 0.88)',
    '0 88px 192px rgba(0, 0, 0, 0.96), 0 84px 168px rgba(0, 0, 0, 0.92)',
    '0 92px 200px rgba(0, 0, 0, 1), 0 88px 176px rgba(0, 0, 0, 0.96)',
  ],
  typography: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 16,
    h1: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: '3rem',
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.01562em',
    },
    h2: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: '2.25rem',
      fontWeight: 700,
      lineHeight: 1.3,
    },
    h3: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: '1.75rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontFamily: "'Inter', sans-serif",
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: 1.6,
    },
    body2: {
      fontFamily: "'Inter', sans-serif",
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.6,
    },
    button: {
      fontFamily: "'Inter', sans-serif",
      fontSize: '0.875rem',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
    caption: {
      fontFamily: "'Inter', sans-serif",
      fontSize: '0.75rem',
      fontWeight: 400,
      lineHeight: 1.5,
    },
    overline: {
      fontFamily: "'Inter', sans-serif",
      fontSize: '0.75rem',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundImage: 'none',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          textTransform: 'uppercase',
          fontWeight: 600,
          letterSpacing: '0.05em',
        },
        contained: {
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          '&:hover': {
            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 16px rgba(0, 0, 0, 0.1)',
          backdropFilter: 'blur(10px)',
        },
      },
    },
  },
};

export const lightThemeOptions: ThemeOptions = {
  ...sharedTheme,
  palette: {
    mode: 'light',
    primary: {
      main: '#00BCD4',
      dark: '#0097A7',
      light: '#4DD0E1',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FF6F00',
      dark: '#E65100',
      light: '#FF9800',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#E3F2FD',
      paper: '#FFFFFF',
    },
    text: {
      primary: 'rgba(0, 0, 0, 0.87)',
      secondary: 'rgba(0, 0, 0, 0.6)',
      disabled: 'rgba(0, 0, 0, 0.38)',
    },
    error: {
      main: '#E53935',
      light: '#EF5350',
      dark: '#C62828',
    },
    warning: {
      main: '#FB8C00',
      light: '#FFA726',
      dark: '#F57C00',
    },
    info: {
      main: '#039BE5',
      light: '#29B6F6',
      dark: '#0277BD',
    },
    success: {
      main: '#43A047',
      light: '#66BB6A',
      dark: '#2E7D32',
    },
    divider: 'rgba(0, 0, 0, 0.12)',
  },
};

export const darkThemeOptions: ThemeOptions = {
  ...sharedTheme,
  palette: {
    mode: 'dark',
    primary: {
      main: '#00E5FF',
      dark: '#00BCD4',
      light: '#64E9FF',
      contrastText: '#0A0E1A',
    },
    secondary: {
      main: '#FFB300',
      dark: '#FF8F00',
      light: '#FFC947',
      contrastText: '#0A0E1A',
    },
    background: {
      default: '#0A0E1A',
      paper: '#1A1F2E',
    },
    text: {
      primary: '#FFFFFF',
      secondary: 'rgba(255, 255, 255, 0.7)',
      disabled: 'rgba(255, 255, 255, 0.4)',
    },
    error: {
      main: '#EF5350',
      light: '#E57373',
      dark: '#C62828',
    },
    warning: {
      main: '#FFA726',
      light: '#FFB74D',
      dark: '#F57C00',
    },
    info: {
      main: '#29B6F6',
      light: '#4FC3F7',
      dark: '#0277BD',
    },
    success: {
      main: '#66BB6A',
      light: '#81C784',
      dark: '#388E3C',
    },
    divider: 'rgba(255, 255, 255, 0.12)',
  },
};