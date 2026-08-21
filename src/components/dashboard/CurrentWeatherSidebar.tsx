import React from 'react';
import { Card, Typography, Box, CircularProgress, Divider, TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloudIcon from '@mui/icons-material/Cloud';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import AirIcon from '@mui/icons-material/Air';
import { useGetColomboWeatherQuery } from '../../services/weatherApi';
import { getWeatherIconUrl } from '../../utils/weatherMapper';

// Quick helper to map code to text
const getWeatherDesc = (code: number) => {
  if (code === 0) return 'Clear Sky';
  if (code <= 3) return 'Partly Cloudy';
  if (code < 70) return 'Light Rain'; // Simple fallback for now
  if (code < 90) return 'Snow';
  return 'Thunderstorm';
};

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
  const weatherCode = data.current.weather_code;
  const iconUrl = getWeatherIconUrl(weatherCode, true);
  const desc = getWeatherDesc(weatherCode);

  // Get daily min/max for today (index 0)
  const minTemp = Math.round(data.daily.temperature_2m_min[0]);
  const maxTemp = Math.round(data.daily.temperature_2m_max[0]);
  
  // Current day name
  const dayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <Card sx={{ p: { xs: 2, md: 3 }, height: { xs: 'auto', md: '100%' }, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#1C1C1E', boxShadow: 'none', borderRadius: 2 }}>
      
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        {/* Search Bar */}
      <TextField
        fullWidth
        placeholder="Search city..."
        variant="outlined"
        size="small"
        sx={{ 
          backgroundColor: 'rgba(255,255,255,0.1)', 
          borderRadius: 2,
          '& fieldset': { border: 'none' },
          input: { color: 'white' }
        }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            )
          }
        }}
      />
      
      {/* Main 3D Icon */}
      <Box sx={{ my: { xs: 1, md: 2 }, display: 'flex', justifyContent: 'center' }}>
        <img src={iconUrl} alt="Weather Icon" width={120} height={120} style={{ filter: 'drop-shadow(0px 10px 10px rgba(0,0,0,0.3))' }} />
      </Box>

      {/* Temperature */}
      <Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '4rem' }, fontWeight: 600, textAlign: 'center' }}>
        {currentTemp}°C
      </Typography>

      {/* City and Day Row */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 1, mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 400 }}>Colombo</Typography>
        <Typography variant="h6" sx={{ fontWeight: 400, color: 'text.secondary' }}>{dayName}</Typography>
      </Box>

      <Divider sx={{ width: '100%', mb: 2, borderColor: 'rgba(255,255,255,0.1)' }} />

      {/* Weather Details List */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <CloudIcon sx={{ color: 'text.secondary' }} />
          <Typography variant="body1">{desc}</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <DeviceThermostatIcon sx={{ color: 'text.secondary' }} />
          <Typography variant="body1">Min Temperature - {minTemp}°C</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <DeviceThermostatIcon sx={{ color: 'text.secondary' }} />
          <Typography variant="body1">Max Temperature - {maxTemp}°C</Typography>
        </Box>
        </Box>
      </Box>

      {/* Bottom Humidity & Wind Card */}
      <Box sx={{ 
        mt: 2, 
        p: 2, 
        borderRadius: 2, 
        backgroundColor: 'rgba(0,0,0,0.3)', // Darker inner box
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <WaterDropIcon sx={{ fontSize: 32 }} />
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 600, lineHeight: 1 }}>{data.current.relative_humidity_2m}%</Typography>
            <Typography variant="caption" color="text.secondary">Humidity</Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AirIcon sx={{ fontSize: 32 }} />
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 600, lineHeight: 1 }}>{data.current.wind_speed_10m}km/h</Typography>
            <Typography variant="caption" color="text.secondary">Wind Speed</Typography>
          </Box>
        </Box>
      </Box>

    </Card>
  );
};