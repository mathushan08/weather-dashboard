import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#131316',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        fontFamily: '"Inter", "Roboto", sans-serif',
      }}
    >
      {/* Floating Card */}
      <Box
        sx={{
          backgroundColor: '#282A2F',
          borderRadius: '24px',
          maxWidth: 480,
          width: '100%',
          px: { xs: 3, sm: 6 },
          py: 7,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          boxShadow: '0 32px 64px rgba(0,0,0,0.5), 0 8px 24px rgba(0,0,0,0.4)',
          textAlign: 'center',
        }}
      >
        {/* 3D Weather Illustration */}
        <Box
          sx={{
            mb: 3,
            position: 'relative',
            width: 150,
            height: 150,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Subtle glow behind icon */}
          <Box
            sx={{
              position: 'absolute',
              width: 120,
              height: 120,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(150,150,200,0.12) 0%, transparent 70%)',
              filter: 'blur(16px)',
            }}
          />
          <img
            src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Cloud%20with%20Lightning.png"
            alt="Lost in the clouds"
            width={140}
            height={140}
            style={{
              filter: 'drop-shadow(0px 12px 24px rgba(0,0,0,0.6)) drop-shadow(0px 0px 32px rgba(120,120,200,0.15))',
              position: 'relative',
              zIndex: 1,
            }}
          />
        </Box>

        {/* 404 Number */}
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '56px', sm: '72px' },
            fontWeight: 800,
            lineHeight: 1,
            mb: 1.5,
            background: 'linear-gradient(135deg, #FFFFFF 40%, #9E9EA7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-2px',
          }}
        >
          404
        </Typography>

        {/* Title */}
        <Typography
          variant="h5"
          sx={{
            fontWeight: 600,
            fontSize: '22px',
            color: '#FFFFFF',
            mb: 2,
          }}
        >
          Lost in the Clouds
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          sx={{
            color: '#9E9EA7',
            fontSize: '14px',
            lineHeight: 1.7,
            maxWidth: 320,
            mx: 'auto',
            mb: 4,
          }}
        >
          The forecast is hazy. The page you're looking for doesn't exist or has been moved.
        </Typography>

        {/* Divider line */}
        <Box
          sx={{
            width: 48,
            height: 2,
            backgroundColor: 'rgba(255,255,255,0.08)',
            borderRadius: 1,
            mb: 4,
          }}
        />

        {/* CTA Button */}
        <Button
          onClick={() => navigate('/')}
          startIcon={<ArrowBackIcon sx={{ fontSize: '16px !important' }} />}
          sx={{
            backgroundColor: '#CBE3DF',
            color: '#1E1F23',
            fontWeight: 700,
            fontSize: '14px',
            px: 4,
            py: 1.5,
            borderRadius: '999px',
            textTransform: 'none',
            letterSpacing: '0.2px',
            boxShadow: '0 4px 16px rgba(203, 227, 223, 0.2)',
            transition: 'all 0.25s ease',
            '&:hover': {
              backgroundColor: '#b8d8d3',
              boxShadow: '0 6px 28px rgba(203, 227, 223, 0.35)',
              transform: 'translateY(-1px)',
            },
            '&:active': {
              transform: 'translateY(0px)',
              boxShadow: '0 2px 8px rgba(203, 227, 223, 0.2)',
            },
          }}
        >
          Return to Dashboard
        </Button>
      </Box>
    </Box>
  );
};

export default NotFound;