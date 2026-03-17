import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/dropzone/styles.css';
import '@mantine/notifications/styles.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MantineProvider, localStorageColorSchemeManager } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';

import './index.css';
import './shared/i18n/i18n';
import { theme } from './app/theme/theme';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider
      theme={theme}
      defaultColorScheme="auto"
      colorSchemeManager={localStorageColorSchemeManager({
        key: 'template.color-scheme',
      })}
    >
      <ModalsProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
        <Notifications position="top-right" />
      </ModalsProvider>
    </MantineProvider>
  </StrictMode>,
);
