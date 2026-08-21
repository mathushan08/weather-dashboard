import React from 'react';
import { Box, Card, Typography, SvgIcon, CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useGetColomboWeatherQuery, useGetColomboAirQualityQuery } from '../../services/weatherApi';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';

const SunriseIcon = (props: any) => (
  <SvgIcon {...props} viewBox="0 0 16 16">
    <path d="M7.646 1.146a.5.5 0 0 1 .708 0l1.5 1.5a.5.5 0 0 1-.708.708L8.5 2.707V4.5a.5.5 0 0 1-1 0V2.707l-.646.647a.5.5 0 1 1-.708-.708zM2.343 4.343a.5.5 0 0 1 .707 0l1.414 1.414a.5.5 0 0 1-.707.707L2.343 5.05a.5.5 0 0 1 0-.707m11.314 0a.5.5 0 0 1 0 .707l-1.414 1.414a.5.5 0 1 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0M11.709 11.5a4 4 0 1 0-7.418 0H.5a.5.5 0 0 0 0 1h15a.5.5 0 0 0 0-1h-3.79zM0 10a.5.5 0 0 1 .5-.5h2.366a5 5 0 1 1 10.268 0H15.5a.5.5 0 0 1 0 1H.5a.5.5 0 0 1-.5-.5"/>
  </SvgIcon>
);

const SunsetIcon = (props: any) => (
  <SvgIcon {...props} viewBox="0 0 16 16">
    <path d="M7.646 4.854a.5.5 0 0 0 .708 0l1.5-1.5a.5.5 0 0 0-.708-.708l-.646.647V1.5a.5.5 0 0 0-1 0v1.793l-.646-.647a.5.5 0 1 0-.708.708zm-5.303-.51a.5.5 0 0 1 .707 0l1.414 1.413a.5.5 0 0 1-.707.707L2.343 5.05a.5.5 0 0 1 0-.707zm11.314 0a.5.5 0 0 1 0 .706l-1.414 1.414a.5.5 0 1 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zM11.709 11.5a4 4 0 1 0-7.418 0H.5a.5.5 0 0 0 0 1h15a.5.5 0 0 0 0-1h-3.79zM0 10a.5.5 0 0 1 .5-.5h2.366a5 5 0 1 1 10.268 0H15.5a.5.5 0 0 1 0 1H.5a.5.5 0 0 1-.5-.5z"/>
  </SvgIcon>
);

// A mini reusable wrapper for our square cards
const HighlightCard: React.FC<{ title: string; children: React.ReactNode; icon?: string }> = ({ title, children, icon }) => (
  <Card sx={{ 
    p: 2, 
    height: '100%', 
    display: 'flex', 
    flexDirection: icon ? 'row' : 'column', 
    justifyContent: icon ? 'space-between' : 'flex-start', 
    alignItems: icon ? 'flex-end' : 'stretch',
    backgroundColor: '#2A2A2D',
    boxShadow: 'none',
    borderRadius: 2
  }}>
    <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        {title}
      </Typography>
      <Box sx={{ mt: 1 }}>
        {children}
      </Box>
    </Box>
    {icon && (
      <Box sx={{ flexShrink: 0 }}>
        <img src={icon} alt="stat icon" width={50} height={50} style={{ filter: 'drop-shadow(0px 5px 5px rgba(0,0,0,0.3))' }} />
      </Box>
    )}
  </Card>
);

export const HighlightsGrid: React.FC = () => {
  const { t } = useTranslation();
  const { data: weatherData, isLoading: isWeatherLoading } = useGetColomboWeatherQuery();
  const { data: aqData, isLoading: isAqLoading } = useGetColomboAirQualityQuery();

  if (isWeatherLoading || isAqLoading || !weatherData) {
    return (
      <Box sx={{ mt: 1, display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Live state logic mapped directly from API
  const aqi = aqData?.current?.european_aqi || 0;
  const aqiStatus = aqi < 50 ? 'Good' : 'Moderate';
  const aqiColor = aqi < 50 ? '#4caf50' : '#ffb300';
  const aqiIcon = aqi < 50 
    ? 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Smilies/Smiling%20Face%20with%20Halo.png'
    : 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Smilies/Sneezing%20Face.png';

  const uv = weatherData.current.uv_index;
  const uvStatus = uv < 3 ? 'Low' : 'Moderate';
  const uvColor = uv < 3 ? '#4caf50' : '#ffb300';
  const uvIcon = uv < 3 
    ? 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Sun%20Behind%20Small%20Cloud.png'
    : 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Sun.png';

  const pressure = Math.round(weatherData.current.surface_pressure);
  const pressureStatus = pressure > 1000 ? 'Normal' : 'Low';
  const pressureIcon = 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Cloud%20with%20Lightning%20and%20Rain.png';

  const formatTime = (isoString: string) => {
    if (!isoString) return '--:--';
    return new Date(isoString).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const sunriseTime = formatTime(weatherData.daily.sunrise[0]);
  const sunsetTime = formatTime(weatherData.daily.sunset[0]);

  // Extract next 7 hours of precipitation probability
  const currentHour = new Date().getHours();
  const precipitationData = weatherData.hourly.time.slice(currentHour, currentHour + 7).map((time, index) => {
    const date = new Date(time);
    let hour = date.getHours();
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12;
    hour = hour ? hour : 12;
    return {
      time: `${hour}${ampm}`,
      amount: weatherData.hourly.precipitation_probability[currentHour + index] || 0
    };
  });

  return (
    <Box sx={{ mt: 1, flexGrow: { xs: 0, md: 1 }, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>{t('dashboard.overview')}</Typography>
      
      <Box 
        sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(3, minmax(0, 1fr))' },
          gap: 1.5 
        }}
      >
        <HighlightCard title={t('highlights.aqi')} icon={aqiIcon}>
          <Typography variant="h3" sx={{ fontWeight: 600 }}>{aqi}</Typography>
          <Typography variant="body2" sx={{ color: aqiColor, mt: 1, fontWeight: 500 }}>{aqiStatus}</Typography>
        </HighlightCard>

        <HighlightCard title={t('highlights.uv')} icon={uvIcon}>
          <Typography variant="h3" sx={{ fontWeight: 600 }}>{uv}</Typography>
          <Typography variant="body2" sx={{ color: uvColor, mt: 1, fontWeight: 500 }}>{uvStatus}</Typography>
        </HighlightCard>

        <Box sx={{ gridColumn: { xs: 'span 2', md: 'span 1' } }}>
          <HighlightCard title={t('highlights.pressure')} icon={pressureIcon}>
            <Typography variant="h3" sx={{ fontWeight: 600 }}>{pressure}</Typography>
            <Typography variant="body2" sx={{ mt: 1, fontWeight: 500 }}>{pressureStatus}</Typography>
          </HighlightCard>
        </Box>
      </Box>

      <Box 
        sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
          gap: 1.5,
          mt: 1.5,
          flexGrow: { xs: 0, md: 1 },
          minHeight: { xs: 'auto', md: 0 }
        }}
      >
        {/* Precipitation Card */}
        <Card sx={{ 
          p: 2, 
          display: 'flex', 
          flexDirection: 'column',
          backgroundColor: '#2A2A2D',
          boxShadow: 'none',
          borderRadius: 2,
          minHeight: { xs: 200, md: 0 }
        }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {t('highlights.precipitation')}
          </Typography>
          <Box sx={{ flexGrow: 1, height: { xs: 160, md: '100%' }, minHeight: { xs: 160, md: 0 } }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={precipitationData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#757575', fontSize: 10 }} 
                  dy={10}
                />
                <YAxis 
                  domain={[0, 100]} 
                  ticks={[20, 40, 60, 80, 100]} 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#757575', fontSize: 10 }} 
                  tickFormatter={(val) => `${val}%`}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#9e9e9e" 
                  strokeWidth={3}
                  fill="#9e9e9e" 
                  fillOpacity={0.15} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        </Card>

        <HighlightCard title={t('highlights.sunrise_sunset')}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <SunriseIcon sx={{ fontSize: 36, color: 'text.secondary' }} />
              <Box>
                <Typography variant="caption" color="text.secondary">Sunrise</Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>{sunriseTime}</Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <SunsetIcon sx={{ fontSize: 36, color: 'text.secondary' }} />
              <Box>
                <Typography variant="caption" color="text.secondary">Sunset</Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>{sunsetTime}</Typography>
              </Box>
            </Box>
          </Box>
        </HighlightCard>
      </Box>
    </Box>
  );
};