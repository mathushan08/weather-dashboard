import React from 'react';
import { Box, Typography } from '@mui/material';

const Dashboard: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h1" gutterBottom>
        Weather Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Our beautiful weather UI components will go here!
      </Typography>
    </Box>
  );
};

export default Dashboard;