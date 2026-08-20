import React from 'react';
import { Box } from '@mui/material';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Box 
      sx={{
        display: 'grid',
        // 1 column on mobile (xs), 2 columns on desktop (md/lg) with the sidebar being fixed width
        gridTemplateColumns: { xs: '1fr', md: '300px 1fr', lg: '320px 1fr' },
        gap: { xs: 2, md: 3 }, // smaller gap on mobile
        minHeight: '100vh',
        bgcolor: 'background.default', // Using the dark theme background
        p: { xs: 2, md: 4 } // padding around the whole app
      }}
    >
      {children}
    </Box>
  );
};