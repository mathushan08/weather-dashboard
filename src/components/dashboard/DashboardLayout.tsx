import React from 'react';
import { Box } from '@mui/material';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Box 
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '300px 1fr', lg: '320px 1fr' },
        gap: { xs: 2, md: 2 }, 
        height: '100vh',       
        overflow: 'hidden',    
        bgcolor: 'background.default',
        p: { xs: 2, md: 3 }    
      }}
    >
      {children}
    </Box>
  );
};