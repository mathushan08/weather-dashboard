import React from 'react';
import { Card, Box } from '@mui/material';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { CurrentWeatherSidebar } from '../components/dashboard/CurrentWeatherSidebar';
import { ForecastRow } from '../components/dashboard/ForecastRow';
import { HighlightsGrid } from '../components/dashboard/HighlightsGrid';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';

const Dashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <CurrentWeatherSidebar />
      
      <Card sx={{ display: 'flex', flexDirection: 'column', p: { xs: 2, md: 3 }, borderRadius: 2, height: { xs: 'auto', md: '100%' }, backgroundColor: '#1C1C1E', boxShadow: 'none', overflow: 'hidden', minHeight: 0 }}>
        <LanguageSwitcher />
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <ForecastRow />
          <HighlightsGrid />
        </Box>
      </Card>
    </DashboardLayout>
  );
};

export default Dashboard;