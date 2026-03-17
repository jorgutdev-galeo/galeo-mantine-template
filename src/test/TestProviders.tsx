import { MantineProvider, localStorageColorSchemeManager } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';
import type { ReactNode } from 'react';

import { theme } from '../app/theme/theme';

export function TestProviders(props: { children: ReactNode }) {
  return (
    <MantineProvider
      theme={theme}
      defaultColorScheme="light"
      colorSchemeManager={localStorageColorSchemeManager({ key: 'test.color-scheme' })}
    >
      <ModalsProvider>
        {props.children}
        <Notifications position="top-right" />
      </ModalsProvider>
    </MantineProvider>
  );
}
