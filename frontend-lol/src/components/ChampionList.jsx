import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_CHAMPIONS } from '../queries';
import { Box, Grid, TextField, Pagination, Typography, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ChampionCard from './ChampionCard';
import ChampionDetailsModal from './ChampionDetailsModal';
import { motion } from 'framer-motion';

const ChampionList = () => {
  const { data, loading, error } = useQuery(GET_ALL_CHAMPIONS);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [selectedChampion, setSelectedChampion] = useState(null);
  
  const itemsPerPage = 20;

  if (loading) return <Typography color="primary" align="center" mt={4}>Cargando campeones...</Typography>;
  if (error) return <Typography color="error" align="center" mt={4}>Error al cargar los datos.</Typography>;

  const champions = data?.getAllChampions || [];
  
  // Filter by search term
  const filteredChampions = champions.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Pagination
  const pageCount = Math.ceil(filteredChampions.length / itemsPerPage);
  const displayedChampions = filteredChampions.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(1); // Reset to first page on search
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const paginationElement = (
    <Pagination 
      count={pageCount} 
      page={page} 
      onChange={(e, value) => {
        setPage(value);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} 
      color="primary" 
      size="large"
      sx={{
        '& .MuiPaginationItem-root': { color: '#f0e6d2' },
        '& .Mui-selected': { backgroundColor: 'rgba(200, 170, 110, 0.3) !important' }
      }}
    />
  );

  return (
    <Box sx={{ width: '100%' }}>
      {/* Search Input */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
        <TextField
          variant="outlined"
          placeholder="Buscar campeones..."
          value={searchTerm}
          onChange={handleSearchChange}
          sx={{
            width: { xs: '100%', sm: '400px' },
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'rgba(9, 20, 40, 0.8)',
              color: '#f0e6d2',
              '& fieldset': { borderColor: '#c8aa6e' },
              '&:hover fieldset': { borderColor: '#f0e6d2' },
              '&.Mui-focused fieldset': { borderColor: '#c8aa6e' },
            }
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#c8aa6e' }} />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Pagination Top */}
      {pageCount > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
          {paginationElement}
        </Box>
      )}

      {/* Grid */}
      {filteredChampions.length === 0 ? (
        <Typography color="text.secondary" align="center">No se encontraron campeones para "{searchTerm}".</Typography>
      ) : (
        <motion.div key={page} variants={containerVariants} initial="hidden" animate="show">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)', md: 'repeat(6, 1fr)', lg: 'repeat(8, 1fr)', xl: 'repeat(10, 1fr)' }, gap: 3 }}>
            {displayedChampions.map((champion) => (
              <Box key={champion.id} sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                 <ChampionCard champion={champion} onClick={setSelectedChampion} />
              </Box>
            ))}
          </Box>
        </motion.div>
      )}

      {/* Pagination Bottom */}
      {pageCount > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          {paginationElement}
        </Box>
      )}

      {/* Modal View */}
      <ChampionDetailsModal 
        open={Boolean(selectedChampion)} 
        onClose={() => setSelectedChampion(null)} 
        championId={selectedChampion} 
      />
    </Box>
  );
};

export default ChampionList;
