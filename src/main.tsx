import React from 'react';
import ReactDOM from 'react-dom/client';
import './i18n/config';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { Provider } from 'react-redux';
import App from './App';
import { darkTheme } from './theme/theme';
import { store } from './store';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>,
);