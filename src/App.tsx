import { Container, CssBaseline, Box, ThemeProvider, createTheme } from '@mui/material';
import TodoList from './components/TodoList';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#5c6ac4',
      light: '#8f9ff8',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#f48fb1',
      light: '#f8bbd0',
      contrastText: '#ffffff',
    },
    background: {
      default: '#eef3ff',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: ['Inter', 'system-ui', 'sans-serif'].join(','),
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', py: 6, bgcolor: 'background.default' }}>
        <Container maxWidth="md">
          <TodoList />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
