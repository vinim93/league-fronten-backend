import React from 'react';
import { Card, CardActionArea, CardContent, CardMedia, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';

const ChampionCard = ({ champion, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ height: '100%', width: '100%' }}
    >
      <Card onClick={() => onClick(champion.id)} sx={{ cursor: 'pointer', height: '100%', width: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardActionArea sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}>
          <CardMedia
            component="img"
            image={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champion.id}_0.jpg`}
            alt={champion.name}
            sx={{ width: '100%', height: '120px', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
          />
          <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', width: '100%', boxSizing: 'border-box' }}>
            <Typography variant="h5" component="div" color="primary" sx={{ fontWeight: 'bold', whiteSpace: 'normal', wordBreak: 'break-word' }}>
              {champion.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', mb: 2, whiteSpace: 'normal', wordBreak: 'break-word' }}>
              {champion.title}
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mt: 'auto' }}>
              {champion.tags.map(tag => (
                <Typography key={tag} variant="caption" sx={{ backgroundColor: 'rgba(200, 170, 110, 0.2)', px: 1, py: 0.5, borderRadius: 1, color: '#c8aa6e' }}>
                  {tag}
                </Typography>
              ))}
            </Box>
          </CardContent>
        </CardActionArea>
      </Card>
    </motion.div>
  );
};

export default ChampionCard;
