import React from 'react';
import { Box } from '@mui/material';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Box 
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '300px 1fr', lg: '320px 1fr' },
        gap: { xs: 2, md: 3 },
        // Desktop: fixed viewport height with no scroll
        // Mobile: natural height, allow vertical scroll
        height: { xs: 'auto', md: '100vh' },
        overflow: { xs: 'auto', md: 'hidden' },
        bgcolor: 'background.default',
        p: { xs: 1.5, md: 3 },
      }}
    >
      {children}
    </Box>
  );
};