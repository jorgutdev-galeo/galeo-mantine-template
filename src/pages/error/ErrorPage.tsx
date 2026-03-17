import { Button, Container, Group, Stack, Text, Title } from '@mantine/core';
import { IconRefresh } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

export function ErrorPage(props: { error?: unknown }) {
  const { t } = useTranslation();
  const message = props.error instanceof Error ? props.error.message : t('error.unknown');

  return (
    <Container size="sm" py={80}>
      <Stack gap="md">
        <Title order={2}>{t('error.title')}</Title>
        <Text c="dimmed">{t('error.subtitle')}</Text>
        <Text size="sm">{message}</Text>
        <Group>
          <Button
            leftSection={<IconRefresh size={16} />}
            onClick={() => window.location.reload()}
          >
            {t('error.reload')}
          </Button>
        </Group>
      </Stack>
    </Container>
  );
}
