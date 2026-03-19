import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, IconButton, Typography, Box, Grid, Chip } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useQuery } from '@apollo/client';
import { GET_CHAMPION_DETAILS } from '../queries';
import { motion, AnimatePresence } from 'framer-motion';

const ChampionDetailsModal = ({ open, onClose, championId }) => {
  const { data, loading, error } = useQuery(GET_CHAMPION_DETAILS, {
    variables: { id: championId },
    skip: !championId,
  });

  const [activeSkin, setActiveSkin] = useState(null);
  
  // Carousel drag state
  const carouselRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    if (data?.getChampion?.skins?.length > 0) {
      setActiveSkin(data.getChampion.skins[0]);
    } else {
      setActiveSkin(null);
    }
  }, [data]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeft(carouselRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 2; // scroll speed
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  if (!open) return null;

  const displayImage = activeSkin && activeSkin.splashUrl 
    ? activeSkin.splashUrl
    : (data?.getChampion?.id ? `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${data.getChampion.id}_0.jpg` : '');

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth PaperProps={{ sx: { background: 'rgba(9, 20, 40, 0.95)', border: '1px solid #c8aa6e', backdropFilter: 'blur(10px)' } }}>
      <IconButton aria-label="close" onClick={onClose} sx={{ position: 'absolute', right: 8, top: 8, color: '#c8aa6e', zIndex: 10 }}>
        <CloseIcon />
      </IconButton>
      <DialogContent sx={{ minHeight: '500px', p: { xs: 2, md: 4 }, overflowX: 'hidden' }}>
        {loading && <Typography color="primary">Cargando datos del campeón...</Typography>}
        {error && <Typography color="error">Error al cargar detalles</Typography>}
        {data && data.getChampion && (
          <AnimatePresence mode="wait">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} key={championId}>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' }, gap: 4 }}>
                {/* Image Left */}
                <Box>
                  <Box sx={{ width: '100%', height: { xs: '300px', md: '500px' }, borderRadius: 2, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.5)', backgroundColor: '#111' }}>
                    {displayImage ? (
                       <img
                          key={displayImage}
                          src={displayImage}
                          alt={data.getChampion.name}
                          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                       />
                    ) : (
                       <Box sx={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <Typography color="primary">Cargando imagen o URL no encontrada...</Typography>
                       </Box>
                    )}
                  </Box>
                </Box>

                {/* Data Right */}
                <Box>
                  <Typography variant="h3" color="primary" sx={{ fontWeight: 'bold' }}>{data.getChampion.name}</Typography>
                  <Typography variant="h6" color="text.secondary" sx={{ fontStyle: 'italic', mb: 2 }}>{data.getChampion.title}</Typography>
                  
                  <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {data.getChampion.tags.map(tag => (
                      <Chip key={tag} label={tag} sx={{ backgroundColor: 'rgba(200, 170, 110, 0.2)', color: '#c8aa6e' }} />
                    ))}
                  </Box>

                  <Typography variant="body1" sx={{ color: '#f0e6d2', mb: 4, maxHeight: '150px', overflowY: 'auto', pr: 1,
                    '&::-webkit-scrollbar': { width: 6 }, '&::-webkit-scrollbar-thumb': { background: '#c8aa6e', borderRadius: 4 } }}>
                    {data.getChampion.blurb}
                  </Typography>

                  <Typography variant="h6" color="primary" sx={{ mb: 1 }}>Estadísticas</Typography>
                  <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                    <Box>
                      <Typography variant="body2" color="text.secondary">HP: {data.getChampion.stats.hp}</Typography>
                      <Typography variant="body2" color="text.secondary">MP: {data.getChampion.stats.mp}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">Ataque: {data.getChampion.stats.attackdamage}</Typography>
                      <Typography variant="body2" color="text.secondary">Armadura: {data.getChampion.stats.armor}</Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Carousel Below */}
                <Box sx={{ gridColumn: '1 / -1' }}>
                  <Typography variant="h6" color="primary" sx={{ mb: 2 }}>Aspectos (Skins)</Typography>
                  <Box 
                    ref={carouselRef}
                    onMouseDown={handleMouseDown}
                    onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                    sx={{ 
                      display: 'flex', 
                      overflowX: 'auto', 
                      gap: 2, 
                      pb: 2, 
                      cursor: isDragging ? 'grabbing' : 'grab',
                      '&::-webkit-scrollbar': { height: 8 }, 
                      '&::-webkit-scrollbar-thumb': { background: '#c8aa6e', borderRadius: 4 },
                      userSelect: 'none'
                    }}
                  >
                    {data.getChampion.skins.map((skin, index) => (
                      <Box 
                        key={skin.id + '-' + index} 
                        onClick={() => !isDragging && setActiveSkin(skin)}
                        sx={{ 
                          minWidth: '200px', 
                          opacity: activeSkin?.id === skin.id ? 1 : 0.5,
                          transition: 'opacity 0.2s',
                          '&:hover': { opacity: 1 }
                        }}
                      >
                        <Box sx={{ width: '200px', height: '112px', borderRadius: '4px', overflow: 'hidden', border: activeSkin?.id === skin.id ? '2px solid #c8aa6e' : '2px solid transparent' }}>
                            <img src={skin.splashUrl} alt={skin.name} style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
                        </Box>
                        <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', mt: 1, color: '#f0e6d2' }}>
                          {skin.name === 'default' ? 'Por Defecto' : skin.name}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            </motion.div>
          </AnimatePresence>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ChampionDetailsModal;
