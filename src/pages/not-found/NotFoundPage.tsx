import { Button, Container, Group, Stack, Text, Title } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export function NotFoundPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Container size="sm" py={80}>
      <Stack gap="md">
        <Title order={2}>{t('notFound.title')}</Title>
        <Text c="dimmed">{t('notFound.subtitle')}</Text>
        <Group>
          <Button
            leftSection={<IconArrowLeft size={16} />}
            onClick={() => navigate('/', { replace: true })}
          >
            {t('notFound.backToHome')}
          </Button>
        </Group>
      </Stack>
    </Container>
  );
}
