import React from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { CurrentWeatherSidebar } from '../components/dashboard/CurrentWeatherSidebar';
import { Box, Typography } from '@mui/material';

const Dashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <CurrentWeatherSidebar />
      <Box>
        <Typography variant="h4" gutterBottom>
          Today's Overview
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Forecast and Highlight tiles will go here...
        </Typography>
      </Box>
    </DashboardLayout>
  );
};

export default Dashboard;