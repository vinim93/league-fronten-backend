import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, IconButton, Typography, Box, Grid, CircularProgress } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import StopIcon from '@mui/icons-material/Stop';
import { useQuery } from '@apollo/client';
import { GET_CHAMPION_DETAILS } from '../queries';
import { motion, AnimatePresence } from 'framer-motion';
import { styled } from '@mui/material/styles';

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    backgroundColor: '#1A1C23', // Color de fondo gris oscuro idéntico a la imagen
    color: '#e4dfd2',
    border: '1px solid #3c3c41',
    boxShadow: '0 0 50px rgba(0,0,0,0.8)',
    overflowY: 'hidden', // Protege contra scrollbar duplicada
    overflowX: 'hidden',
    padding: '24px 32px',
    borderRadius: '12px', // Bordes más redondeados
    display: 'flex',
    flexDirection: 'column'
  }
}));

const StatBar = ({ label, value, max = 10 }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, position: 'relative' }}>
      <Typography sx={{ width: '80px', fontSize: '13px', color: '#90959c', textTransform: 'capitalize' }}>{label}</Typography>
      <Box sx={{ flex: 1, mr: 1, height: '4px', backgroundColor: '#3b3e46', borderRadius: '4px', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{
          position: 'absolute', left: 0, top: 0, height: '100%', width: `${(value / max) * 100}%`,
          background: 'linear-gradient(90deg, #6c4293, #b55ff3)', borderRadius: '4px'
        }} />
      </Box>
      <Typography sx={{ fontSize: '14px', fontWeight: 'bold', color: '#e4dfd2', width: '20px', textAlign: 'right' }}>{value}</Typography>
    </Box>
  );
};

const AbilityCard = ({ isActive, onClick, spell, letter, champKey, idx }) => {
  if (!spell) return null; // Safe guard
  const isPassive = idx === 'passive';
  const slotKey = isPassive ? 'P1' : (idx === 0 ? 'Q1' : (idx === 1 ? 'W1' : (idx === 2 ? 'E1' : 'R1')));
  const videoUrl = champKey ? `https://d28xe8vt774jo5.cloudfront.net/champion-abilities/${champKey.padStart(4, '0')}/ability_${champKey.padStart(4, '0')}_${slotKey}.webm` : null;

  return (
    <Box
      onClick={onClick}
      component={motion.div}
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      sx={{
        width: '100%',
        gridColumn: isActive ? 'span 2' : 'span 1', // El activo ocupa el doble de ancho en la cuadrícula de 6
        backgroundColor: isActive ? '#1e2329' : '#15171d',
        border: isActive ? '2px solid #b55ff3' : '1px solid #2d323c',
        borderRadius: '8px',
        cursor: 'pointer',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: isActive ? '0 0 25px rgba(181, 95, 243, 0.25)' : 'none',
        transition: 'border-color 0.2s ease, background-color 0.2s ease',
        '&:hover': {
          borderColor: isActive ? '#b55ff3' : '#6f6f7b',
        }
      }}
    >
      <motion.div layout style={{ padding: '12px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Icon Container */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
          <Box sx={{
            width: '56px',
            height: '56px',
            border: isActive ? '2px solid #b55ff3' : '1px solid #a09b8c',
            borderRadius: '4px',
            overflow: 'hidden',
            position: 'relative',
            boxShadow: isActive ? '0 0 10px rgba(181, 95, 243, 0.4)' : 'none'
          }}>
            {spell.image?.full && (
              <img src={`https://ddragon.leagueoflegends.com/cdn/13.24.1/img/${isPassive ? 'passive' : 'spell'}/${spell.image.full}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={spell.name} />
            )}
            <Box sx={{ position: 'absolute', bottom: 0, width: '100%', backgroundColor: 'rgba(0,0,0,0.8)', color: '#fff', fontSize: '10px', fontWeight: 'bold', textAlign: 'center' }}>
              {letter}
            </Box>
          </Box>
        </Box>

        {/* Name */}
        <Typography sx={{ fontSize: '12px', fontWeight: 'bold', color: '#e4dfd2', textAlign: 'center', mb: 0.5 }}>
          {spell.name}
        </Typography>

        {/* Content based on Active State */}
        {isActive ? (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
          >
            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontSize: '13px', color: '#90959c', lineHeight: 1.5 }}
                dangerouslySetInnerHTML={{ __html: spell.description }}
              />
            </Box>

            {!isPassive && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, borderTop: '1px solid #2d323c', pt: 1.5 }}>
                <Typography sx={{ fontSize: '12px', color: '#90959c' }}>CD: <span style={{ color: '#e4dfd2', fontWeight: 'bold' }}>{spell.cooldownBurn}s</span></Typography>
                <Typography sx={{ fontSize: '12px', color: '#90959c' }}>
                  Mana: <span style={{ color: '#00ccff', fontWeight: 'bold' }}>💧 {spell.costBurn}</span>
                </Typography>
              </Box>
            )}

            {/* Video at the bottom */}
            {videoUrl && (
              <Box sx={{
                width: '100%',
                backgroundColor: '#000',
                borderRadius: '6px',
                overflow: 'hidden',
                border: '1px solid #3c3c41',
                mt: 'auto',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                {/* controls habilitado nativamente para probar audio */}
                <video
                  src={videoUrl}
                  autoPlay
                  loop
                  controls
                  playsInline
                  style={{ width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }}
                />
              </Box>
            )}
          </motion.div>
        ) : (
          <Box sx={{ mt: 0, display: 'flex', flexDirection: 'column', flex: 1 }}>
            <Typography sx={{ fontSize: '11px', color: '#90959c', textAlign: 'center', mb: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
              dangerouslySetInnerHTML={{ __html: spell.description }}
            />
            {!isPassive && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1, mt: 'auto', borderTop: '1px solid transparent' }}>
                <Typography sx={{ fontSize: '10px', color: '#90959c' }}>CD: {spell.cooldownBurn?.split('/')[0]}s</Typography>
                <Typography sx={{ fontSize: '10px', color: '#00ccff' }}>💧 {spell.costBurn?.split('/')[0]}</Typography>
              </Box>
            )}
          </Box>
        )}
      </motion.div>
    </Box>
  );
};

const ChampionDetailsModal = ({ open, onClose, championId }) => {
  const { data, loading, error } = useQuery(GET_CHAMPION_DETAILS, {
    variables: { id: championId },
    skip: !championId,
  });

  const [selectedAbilityIdx, setSelectedAbilityIdx] = useState(null);
  const [selectedSkinNum, setSelectedSkinNum] = useState(0);
  const [isPlayingLore, setIsPlayingLore] = useState(false);

  const carouselRef = React.useRef(null);
  const isDraggingRef = React.useRef(false);
  const startXRef = React.useRef(0);
  const scrollLeftRef = React.useRef(0);
  const draggedDistanceRef = React.useRef(0);

  useEffect(() => {
    if (open) {
      setSelectedAbilityIdx(null);
      setSelectedSkinNum(0);
    }
    // Detener audio al cerrar o cambiar campeón
    window.speechSynthesis.cancel();
    setIsPlayingLore(false);
  }, [open, championId]);

  const toggleLoreAudio = () => {
    if (isPlayingLore) {
      window.speechSynthesis.cancel();
      setIsPlayingLore(false);
    } else {
      let champData = data?.getChampion;
      const text = champData?.lore || champData?.blurb || "";
      if (!text) return;

      window.speechSynthesis.cancel(); // Precaution
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-MX';
      // Ajustes más conservadores para no distorsionar la voz y que mantenga su alma original
      utterance.pitch = 0.95; 
      utterance.rate = 0.96; 

      const voices = window.speechSynthesis.getVoices();
      const spanishVoices = voices.filter(v => v.lang.startsWith('es'));
      
      // Intentar buscar voces Neural (Edge), Google (Chrome), en su versión de Alta Calidad
      const premiumVoices = spanishVoices.filter(v => v.name.includes('Natural') || v.name.includes('Online') || v.name.includes('Google'));
      
      // Buscar hombre en Premium
      const malePremium = premiumVoices.find(v => {
        const n = v.name.toLowerCase();
        return n.includes('jorge') || n.includes('diego') || n.includes('alonso') || n.includes('hombre') || n.includes('male');
      });

      if (malePremium) {
        utterance.voice = malePremium;
      } else if (premiumVoices.length > 0) {
        utterance.voice = premiumVoices[0];
      } else {
        // Fallback a voz de hombre normal o la que haya
        const maleVoice = spanishVoices.find(v => {
          const n = v.name.toLowerCase();
          return n.includes('pablo') || n.includes('jorge') || n.includes('diego') || n.includes('carlos') || n.includes('raul');
        });
        if (maleVoice) utterance.voice = maleVoice;
        else if (spanishVoices.length > 0) utterance.voice = spanishVoices[0];
      }

      utterance.onend = () => setIsPlayingLore(false);
      utterance.onerror = () => setIsPlayingLore(false);

      window.speechSynthesis.speak(utterance);
      setIsPlayingLore(true);
    }
  };

  if (!open) return null;

  let champ = data?.getChampion;

  return (
    <StyledDialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <Box sx={{ position: 'relative', mb: 2 }}>
        <Typography variant="h6" sx={{ color: '#e4dfd2', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '14px', fontWeight: 'bold' }}>
          CHAMPION DETAILS: <span style={{ color: '#a09b8c', fontWeight: 'normal' }}>{champ ? `${champ.name.toUpperCase()} - ${champ.title}` : 'LOADING...'}</span>
        </Typography>
        <IconButton onClick={onClose} sx={{ color: '#90959c', position: 'absolute', right: -12, top: -20 }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 0, display: 'flex', flexDirection: 'column', overflowY: 'auto', overflowX: 'hidden', pr: 1 }}>
        {loading && (
          <Box sx={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 2 }}>
            <CircularProgress sx={{ color: '#cfa358' }} size={60} />
            <Typography sx={{ color: '#cfa358', fontStyle: 'italic', letterSpacing: '1px' }}>Invocando al campeón...</Typography>
          </Box>
        )}

        {error && (
          <Box sx={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Typography color="error">Ocurrió un error al cargar los datos del campeón.</Typography>
          </Box>
        )}

        {champ && (
          <AnimatePresence mode="wait">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={champ.id} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Grid container spacing={3} sx={{ width: '100%', m: 0, flexWrap: 'nowrap' }}>
                {/* LEFT COLUMN: Splash & Stats */}
                <Grid item xs={4} sx={{ display: 'flex', flexDirection: 'column', p: '0 !important', pt: '12px !important', minWidth: '320px' }}>
                  {/* Splash Art FAKE POP-OUT (Simulando PNG transparente recortado) */}
                  <Box sx={{ width: '100%', height: '360px', mb: 3, position: 'relative' }}>
                    {/* La "Vasija" o Marco (Fondo estático debajo de la imagen) */}
                    <Box sx={{ position: 'absolute', bottom: 0, left: '5%', right: 0, top: '40px', borderRadius: '4px', border: '1px solid #2d323c', backgroundColor: '#111318', zIndex: 0 }} />

                    {/* La Imagen del Campeón desbordando libremente */}
                    <Box
                      component={motion.div}
                      whileHover={{ scale: 1.05, y: -10 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1 }}
                    >
                      <img
                        src={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champ.id}_${selectedSkinNum}.jpg`}
                        alt={champ.name}
                        style={{
                          position: 'absolute',
                          top: '-15px',     // Sale hacia arriba de la vasija
                          left: '-20px',    // Sale por la izquierda de la vasija
                          width: 'calc(100% + 30px)',
                          height: 'calc(100% + 20px)',
                          objectFit: 'cover',
                          objectPosition: 'top center',
                          // MÁGIA CSS: Difuminamos los bordes cuadrados para simular que es un recorte sobre el modal
                          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 95%, transparent 100%), linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, transparent 100%)',
                          WebkitMaskComposite: 'source-in',
                          maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 95%, transparent 100%), linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, transparent 100%)',
                          maskComposite: 'intersect'
                        }}
                      />
                    </Box>
                  </Box>

                  {/* Statistics Block */}
                  <Box sx={{ backgroundColor: '#1E2329', p: 3, borderRadius: '6px', border: '1px solid #2d323c', flexShrink: 0 }}>
                    <Typography sx={{ color: '#e4dfd2', fontWeight: 'bold', mb: 2, letterSpacing: '1px', fontSize: '14px' }}>STATISTICS</Typography>

                    <Box sx={{ mb: 4, position: 'relative' }}>
                      {/* Scale numbers for the bars */}
                      <Box sx={{ position: 'absolute', top: '-18px', left: '80px', right: '36px', display: 'flex', justifyContent: 'space-between', px: 1 }}>
                        {[0, 1, 3, 5, 6, 8, 10].map(n => (
                          <Typography key={n} sx={{ fontSize: '10px', color: '#656a73' }}>{n}</Typography>
                        ))}
                      </Box>
                      <StatBar label="Attack" value={champ.info.attack} />
                      <StatBar label="Defense" value={champ.info.defense} />
                      <StatBar label="Magic" value={champ.info.magic} />
                      <StatBar label="Difficulty" value={champ.info.difficulty} />
                    </Box>

                    {/* Number Stats grid */}
                    <Box sx={{ borderTop: '1px solid #2d323c', pt: 2 }}>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography sx={{ color: '#90959c', fontSize: '13px' }}>Health</Typography>
                            <Typography sx={{ color: '#e4dfd2', fontSize: '13px', fontWeight: 'bold' }}>{champ.stats.hp}</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography sx={{ color: '#90959c', fontSize: '13px' }}>Mana</Typography>
                            <Typography sx={{ color: '#e4dfd2', fontSize: '13px', fontWeight: 'bold' }}>{champ.stats.mp}</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography sx={{ color: '#90959c', fontSize: '13px' }}>AD</Typography>
                            <Typography sx={{ color: '#e4dfd2', fontSize: '13px', fontWeight: 'bold' }}>{champ.stats.attackdamage}</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography sx={{ color: '#90959c', fontSize: '13px' }}>Armor</Typography>
                            <Typography sx={{ color: '#e4dfd2', fontSize: '13px', fontWeight: 'bold' }}>{champ.stats.armor}</Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={6}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography sx={{ color: '#90959c', fontSize: '13px' }}>Heal Regen</Typography>
                            <Typography sx={{ color: '#e4dfd2', fontSize: '13px', fontWeight: 'bold' }}>{champ.stats.hpregen}</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography sx={{ color: '#90959c', fontSize: '13px' }}>MR</Typography>
                            <Typography sx={{ color: '#e4dfd2', fontSize: '13px', fontWeight: 'bold' }}>{champ.stats.spellblock}</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography sx={{ color: '#90959c', fontSize: '13px' }}>Speed</Typography>
                            <Typography sx={{ color: '#e4dfd2', fontSize: '13px', fontWeight: 'bold' }}>{champ.stats.movespeed}</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography sx={{ color: '#90959c', fontSize: '13px' }}>Range</Typography>
                            <Typography sx={{ color: '#e4dfd2', fontSize: '13px', fontWeight: 'bold' }}>{champ.stats.attackrange}</Typography>
                          </Box>
                        </Grid>
                      </Grid>
                    </Box>
                  </Box>
                </Grid>

                {/* RIGHT COLUMN: Info & Abilities */}
                <Grid item xs={8} sx={{ display: 'flex', flexDirection: 'column', pl: '32px !important', pt: '12px !important', minWidth: '600px' }}>

                  {/* Top Header Card (Golden Outline Style) */}
                  <Box sx={{
                    display: 'flex', alignItems: 'center', mb: 3, p: 2,
                    backgroundColor: '#20252b', border: '1px solid #cfa358',
                    borderRadius: '6px', position: 'relative'
                  }}>
                    <Box sx={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', border: '1px solid #cfa358', mr: 2 }}>
                      {champ.image?.full && (
                        <img src={`https://ddragon.leagueoflegends.com/cdn/13.24.1/img/champion/${champ.image.full}`} alt={champ.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      )}
                    </Box>

                    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#e4dfd2', lineHeight: 1.2 }}>{champ.name}</Typography>
                      <Typography sx={{ color: '#90959c', fontSize: '13px' }}>{champ.title}</Typography>
                    </Box>

                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', mr: 1 }}>
                      <Typography sx={{ color: '#cfa358', fontSize: '13px', display: 'flex', alignItems: 'center', gap: 1 }}>
                        ⚔️ {champ.tags.join(' / ')}
                      </Typography>
                    </Box>
                  </Box>

                  {/* LORE SECTION (Moved to middle / higher up) */}
                  <Box sx={{ mb: 4, px: 0.5, position: 'relative' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                      <Typography sx={{ color: '#e4dfd2', fontWeight: 'bold', letterSpacing: '2px', fontSize: '14px' }}>LORE</Typography>
                      <IconButton 
                        onClick={toggleLoreAudio} 
                        size="small" 
                        sx={{ 
                          color: isPlayingLore ? '#b55ff3' : '#cfa358', 
                          border: '1px solid', 
                          borderColor: isPlayingLore ? '#b55ff3' : '#cfa358', 
                          transition: 'all 0.3s',
                          '&:hover': { backgroundColor: isPlayingLore ? 'rgba(181, 95, 243, 0.1)' : 'rgba(207, 163, 88, 0.1)' } 
                        }}
                      >
                        {isPlayingLore ? <StopIcon fontSize="small" /> : <VolumeUpIcon fontSize="small" />}
                      </IconButton>
                    </Box>
                    <Typography sx={{ color: '#cfc9c2', fontSize: '13px', lineHeight: 1.6 }}>
                      {champ.lore || champ.blurb}
                    </Typography>
                  </Box>

                  {/* Abilities Header */}
                  <Typography sx={{ color: '#e4dfd2', fontWeight: 'bold', mb: 3, letterSpacing: '2px', fontSize: '14px', flexShrink: 0 }}>ABILITIES</Typography>

                  {/* Abilities List - CSS GRID con expansión dinámica (6 fr) */}
                  <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px', alignItems: 'start', flex: 1, overflowY: 'visible', pr: 1 }}>
                    <AbilityCard
                      isActive={selectedAbilityIdx === 'passive'} onClick={() => setSelectedAbilityIdx(selectedAbilityIdx === 'passive' ? null : 'passive')}
                      spell={champ.passive} letter="P" champKey={champ.key} idx="passive"
                    />

                    {champ.spells?.map((spell, idx) => (
                      <AbilityCard
                        key={spell.id} isActive={selectedAbilityIdx === idx} onClick={() => setSelectedAbilityIdx(selectedAbilityIdx === idx ? null : idx)}
                        spell={spell} letter={idx === 0 ? 'Q' : (idx === 1 ? 'W' : (idx === 2 ? 'E' : 'R'))}
                        champKey={champ.key} idx={idx}
                      />
                    ))}
                  </Box>

                </Grid>
              </Grid>

              {/* Skins Carousel */}
              <Box sx={{ mt: 5, mb: 2, px: 2, flexShrink: 0 }}>
                <Typography sx={{ color: '#e4dfd2', fontWeight: 'bold', mb: 2, letterSpacing: '2px', fontSize: '14px' }}>SKINS</Typography>
                <Box
                  ref={carouselRef}
                  onMouseDown={(e) => {
                    isDraggingRef.current = true;
                    draggedDistanceRef.current = 0; // Reiniciar distancia
                    startXRef.current = e.pageX - carouselRef.current.offsetLeft;
                    scrollLeftRef.current = carouselRef.current.scrollLeft;
                  }}
                  onMouseLeave={() => { isDraggingRef.current = false; }}
                  onMouseUp={() => { isDraggingRef.current = false; }}
                  onMouseMove={(e) => {
                    if (!isDraggingRef.current) return;
                    e.preventDefault();
                    const x = e.pageX - carouselRef.current.offsetLeft;
                    const walk = (x - startXRef.current) * 2; // scroll más rápido
                    draggedDistanceRef.current = Math.abs(x - startXRef.current); // Rastrear movimiento real
                    carouselRef.current.scrollLeft = scrollLeftRef.current - walk;
                  }}
                  sx={{
                    display: 'flex', gap: '16px', overflowX: 'auto', pb: 2,
                    cursor: 'grab',
                    userSelect: 'none', // Evitar seleccionar texto o imágenes accidentalmente
                    '&:active': { cursor: 'grabbing' },
                    '&::-webkit-scrollbar': { height: '8px' },
                    '&::-webkit-scrollbar-track': { backgroundColor: '#111318', borderRadius: '4px' },
                    '&::-webkit-scrollbar-thumb': { backgroundColor: '#2d323c', borderRadius: '4px' },
                    '&::-webkit-scrollbar-thumb:hover': { backgroundColor: '#cfa358' },
                  }}>
                  {champ.skins?.map((skin) => (
                    <Box
                      key={skin.id}
                      onClick={(e) => {
                        // Si movió el ratón más de 5 pixeles, es un arrastre (scroll) y no un clic intencional
                        if (draggedDistanceRef.current > 5) {
                          e.preventDefault();
                          return;
                        }
                        setSelectedSkinNum(skin.num);
                      }}
                      sx={{
                        minWidth: '220px', width: '220px', borderRadius: '6px', overflow: 'hidden',
                        border: selectedSkinNum === skin.num ? '2px solid #cfa358' : '1px solid #2d323c',
                        flexShrink: 0,
                        cursor: 'pointer',
                        transition: 'border 0.2s',
                        '&:hover': { border: '2px solid #b55ff3' }
                      }}>
                      <Box sx={{ width: '100%', height: '125px', position: 'relative' }}>
                        <img
                          src={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champ.id}_${skin.num}.jpg`}
                          alt={skin.name}
                          draggable="false"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                        />
                      </Box>
                      <Box sx={{ backgroundColor: '#1A1C23', borderTop: '1px solid #2d323c', p: 1.5, textAlign: 'center' }}>
                        <Typography sx={{ color: '#e4dfd2', fontSize: '13px', fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {skin.name === 'default' ? champ.name : skin.name}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>

            </motion.div>
          </AnimatePresence>
        )}
      </DialogContent>
    </StyledDialog>
  );
};

export default ChampionDetailsModal;
