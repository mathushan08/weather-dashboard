import React from 'react';
import { Button, Box } from '@mui/material';
import { useTranslation } from 'react-i18next';

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    if (i18n.language === 'en') i18n.changeLanguage('ta');
    else if (i18n.language === 'ta') i18n.changeLanguage('si');
    else i18n.changeLanguage('en');
  };

  const getButtonText = () => {
    if (i18n.language === 'en') return 'தமிழ்';
    if (i18n.language === 'ta') return 'සිංහල';
    return 'English';
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
      <Button 
        variant="outlined" 
        size="small" 
        onClick={toggleLanguage}
        sx={{ borderRadius: 6, borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}
      >
        {getButtonText()}
      </Button>
    </Box>
  );
};
