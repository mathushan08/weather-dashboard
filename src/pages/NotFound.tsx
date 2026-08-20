import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box 
      sx={{ 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}
    >
      <Typography variant="h2" gutterBottom>
        404 - Page Not Found
      </Typography>
      <Button variant="contained" onClick={() => navigate('/')}>
        Return to Dashboard
      </Button>
    </Box>
  );
};

export default NotFound;