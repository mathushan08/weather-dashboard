import React from 'react';
import { Box, Card, Typography } from '@mui/material';

// A mini reusable wrapper for our square cards
const HighlightCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <Card sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
    <Typography variant="body2" color="text.secondary" gutterBottom>
      {title}
    </Typography>
    <Box sx={{ mt: 'auto' }}>
      {children}
    </Box>
  </Card>
);

export const HighlightsGrid: React.FC = () => {
  return (
    <Box sx={{ mt: 2 }}> {/* Reduced from mt: 4 to mt: 2 */}
      <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600 }}>Today's Overview</Typography>
      
      <Box 
        sx={{ 
          display: 'grid', 
          // Force 3 columns on standard desktop (md) instead of extra-large (xl)
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
          gap: 2 
        }}
      >
        <HighlightCard title="Air Quality Index">
          <Typography variant="h3" sx={{ fontWeight: 600 }}>53</Typography>
          <Typography variant="body2" sx={{ color: '#4caf50', mt: 1, fontWeight: 500 }}>Good</Typography>
        </HighlightCard>

        <HighlightCard title="UV Index">
          <Typography variant="h3" sx={{ fontWeight: 600 }}>3</Typography>
          <Typography variant="body2" sx={{ color: '#ffb300', mt: 1, fontWeight: 500 }}>Moderate</Typography>
        </HighlightCard>

        <HighlightCard title="Pressure (hpa)">
          <Typography variant="h3" sx={{ fontWeight: 600 }}>1006</Typography>
          <Typography variant="body2" sx={{ mt: 1, fontWeight: 500 }}>Normal</Typography>
        </HighlightCard>

        <HighlightCard title="Sunrise & Sunset">
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 1 }}>
             <Typography variant="body1">🌅 7:06 AM</Typography>
             <Typography variant="body1">🌇 7:03 PM</Typography>
          </Box>
        </HighlightCard>
        
        {/* Precipitation is wider, so we make it span 2 columns on larger screens */}
        <Card sx={{ p: 2, gridColumn: { sm: 'span 2' }, display: 'flex', flexDirection: 'column' }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Precipitation
          </Typography>
          {/* A simple visual mock of a chart curve for now */}
          <Box sx={{ 
            height: 60, 
            width: '100%', 
            borderBottom: '2px solid rgba(255,255,255,0.2)', 
            borderTop: '2px solid #90caf9',
            mt: 2, 
            borderRadius: '50% 50% 0 0',
            opacity: 0.8
          }} />
        </Card>
      </Box>
    </Box>
  );
};