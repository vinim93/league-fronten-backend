import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import ParticlesBackground from './components/ParticlesBackground';
import ChampionList from './components/ChampionList';

function App() {
  return (
    <>
      <ParticlesBackground />
      <Container maxWidth="xl" sx={{ pt: 4, pb: 4, minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        <Box textAlign="center" mb={6}>
          <Typography variant="h2" color="primary" sx={{ textTransform: 'uppercase', letterSpacing: 2, fontWeight: 700 }}>
            League of Legends
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ mt: 1, letterSpacing: 1 }}>
            Champion Roster
          </Typography>
        </Box>
        <ChampionList />
      </Container>
    </>
  );
}

export default App;
