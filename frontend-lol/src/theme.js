import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#c8aa6e', // League Gold
    },
    secondary: {
      main: '#0a1428', // League Dark Blue
    },
    background: {
      default: '#010a13',
      paper: '#091428',
    },
    text: {
      primary: '#f0e6d2', // League light gold/white
      secondary: '#c8aa6e',
    },
  },
  typography: {
    fontFamily: '"Beaufort for LOL", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 'bold',
    },
    h2: {
      fontWeight: 'bold',
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #c8aa6e',
          borderRadius: 8,
          backgroundColor: '#091428',
        },
      },
    },
  },
});

export default theme;
