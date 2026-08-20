import React from 'react';
import { Box } from '@mui/material';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { CurrentWeatherSidebar } from '../components/dashboard/CurrentWeatherSidebar';
import { ForecastRow } from '../components/dashboard/ForecastRow';
import { HighlightsGrid } from '../components/dashboard/HighlightsGrid'; // <-- Add this import

const Dashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <CurrentWeatherSidebar />
      
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <ForecastRow />
        <HighlightsGrid /> {/* <-- Add the component here */}
      </Box>
    </DashboardLayout>
  );
};

export default Dashboard;