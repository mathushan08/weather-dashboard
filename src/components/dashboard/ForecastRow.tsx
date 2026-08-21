import React from 'react';
import { Box, Card, Typography, CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useGetColomboWeatherQuery } from '../../services/weatherApi';
import { getWeatherIconUrl } from '../../utils/weatherMapper';

export const ForecastRow: React.FC = () => {
  const { t } = useTranslation();
  const { data, isLoading } = useGetColomboWeatherQuery();

  if (isLoading) return <CircularProgress />;
  if (!data) return null;

  const daily = data.daily;

  return (
    <Box sx={{ mt: 1, mb: 2 }}>
      {/* Today / Week Toggle Header */}
      <Box sx={{ display: 'flex', gap: 3, mb: 2 }}>
        <Typography variant="h6" sx={{ color: 'text.secondary', cursor: 'pointer' }}>{t('dashboard.today')}</Typography>
        <Typography variant="h6" sx={{ borderBottom: '2px solid white', cursor: 'pointer', pb: 0.5 }}>{t('dashboard.week')}</Typography>
      </Box>

      {/* Scrollable on mobile, 7-col grid on desktop */}
      <Box sx={{ 
        display: { xs: 'flex', md: 'grid' },
        gridTemplateColumns: { md: 'repeat(7, minmax(0, 1fr))' },
        gap: 1.5,
        overflowX: { xs: 'auto', md: 'unset' },
        pb: { xs: 1, md: 0 },
        '&::-webkit-scrollbar': { height: 4 },
        '&::-webkit-scrollbar-thumb': { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 2 },
      }}>
        {daily.time.slice(0, 7).map((dateString, index) => {
          const date = new Date(dateString);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          const maxTemp = Math.round(daily.temperature_2m_max[index]);
          const minTemp = Math.round(daily.temperature_2m_min[index]);

          return (
            <Card 
              key={dateString} 
              sx={{ 
                p: 1.5,
                minWidth: { xs: 80, md: 'unset' },
                flexShrink: { xs: 0, md: 'unset' },
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                boxShadow: 'none',
                backgroundColor: index === 0 ? '#3a3a3c' : '#2A2A2D',
                borderRadius: 2
              }}
            >
              <Typography variant="body1" sx={{ fontWeight: 500 }}>{index === 0 ? t('dashboard.today') : dayName}</Typography>
              <img src={getWeatherIconUrl(daily.weather_code[index], true)} alt="Forecast Icon" width={45} height={45} style={{ margin: '8px 0' }} />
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