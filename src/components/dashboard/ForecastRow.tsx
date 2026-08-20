import React from 'react';
import { Box, Card, Typography, CircularProgress } from '@mui/material';
import CloudIcon from '@mui/icons-material/Cloud'; // Using MUI icon as requested
import { useGetColomboWeatherQuery } from '../../services/weatherApi';

export const ForecastRow: React.FC = () => {
  const { data, isLoading } = useGetColomboWeatherQuery();

  if (isLoading) return <CircularProgress />;
  if (!data) return null;

  const daily = data.daily;

  return (
    <Box sx={{ mt: 2, mb: 4 }}>
      {/* Today / Week Toggle Header */}
      <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ color: 'text.secondary', cursor: 'pointer' }}>Today</Typography>
        <Typography variant="h6" sx={{ borderBottom: '2px solid white', cursor: 'pointer', pb: 0.5 }}>Week</Typography>
      </Box>

      {/* Horizontal scrolling container for the cards */}
      <Box sx={{ display: 'flex', gap: 2, overflowX: 'auto', pb: 2 }}>
        {daily.time.slice(0, 7).map((dateString, index) => {
          const date = new Date(dateString);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          const maxTemp = Math.round(daily.temperature_2m_max[index]);
          const minTemp = Math.round(daily.temperature_2m_min[index]);

          return (
            <Card 
              key={dateString} 
              sx={{ 
                minWidth: 110, 
                p: 2, 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                backgroundColor: index === 0 ? 'rgba(255,255,255,0.05)' : 'background.paper' // Highlight today slightly
              }}
            >
              <Typography variant="body1" sx={{ fontWeight: 500 }}>{index === 0 ? 'Today' : dayName}</Typography>
              <CloudIcon sx={{ my: 1.5, fontSize: 40, color: '#90caf9' }} />
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Typography variant="body1">{maxTemp}°</Typography>
                <Typography variant="body1" color="text.secondary">{minTemp}°</Typography>
              </Box>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
};