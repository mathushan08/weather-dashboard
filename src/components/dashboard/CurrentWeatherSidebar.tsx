import React from 'react';
import { Card, Typography, Box, CircularProgress, Divider } from '@mui/material';
import WbSunnyIcon from '@mui/icons-material/WbSunny'; // Placeholder MUI icon for now
import { useGetColomboWeatherQuery } from '../../services/weatherApi';

export const CurrentWeatherSidebar: React.FC = () => {
  const { data, error, isLoading } = useGetColomboWeatherQuery();

  if (isLoading) {
    return (
      <Card sx={{ p: 3, height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <CircularProgress />
      </Card>
    );
  }

  if (error || !data) {
    return (
      <Card sx={{ p: 3, height: '100%' }}>
        <Typography color="error">Failed to load weather data.</Typography>
      </Card>
    );
  }

  const currentTemp = Math.round(data.current.temperature_2m);

  return (
    <Card sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* We will add the Search input here later */}
      
      <Box sx={{ my: 4 }}>
        <WbSunnyIcon sx={{ fontSize: 120, color: '#FFD700' }} />
      </Box>

      <Typography variant="h1" sx={{ fontSize: '4rem', fontWeight: 600 }}>
        {currentTemp}°C
      </Typography>

      <Typography variant="h6" sx={{ mt: 2 }}>
        Colombo
      </Typography>

      <Divider sx={{ width: '100%', my: 3, borderColor: 'rgba(255,255,255,0.1)' }} />

      {/* We will add the Wind and Humidity blocks below the divider soon */}
      <Typography variant="body2" color="text.secondary">
        Wind: {data.current.wind_speed_10m} km/h
      </Typography>
    </Card>
  );
};