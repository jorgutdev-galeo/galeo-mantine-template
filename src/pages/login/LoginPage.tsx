import {
  Anchor,
  BackgroundImage,
  Box,
  Button,
  Card,
  Container,
  Group,
  Paper,
  Stack,
  Text,
  Title,
  useMantineColorScheme,
} from '@mantine/core';
import { IconArrowRight, IconLockOpen2, IconMoon, IconSun } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { useAuth } from '../../shared/auth/useAuth';
import { useLanguage } from '../../shared/i18n/useLanguage';

export function LoginPage() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const { language, setLanguage } = useLanguage();

  return (
    <Box mih="100vh" bg="var(--mantine-color-body)">
      <BackgroundImage
        src="data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27800%27%3E%3Cdefs%3E%3CradialGradient%20id%3D%27g%27%20cx%3D%2720%25%27%20cy%3D%2720%25%27%20r%3D%2780%25%27%3E%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%238c7cff%27%20stop-opacity%3D%270.35%27/%3E%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%2340c057%27%20stop-opacity%3D%270.12%27/%3E%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23000000%27%20stop-opacity%3D%270%27/%3E%3C/radialGradient%3E%3C/defs%3E%3Crect%20width%3D%271200%27%20height%3D%27800%27%20fill%3D%27url(%23g)%27/%3E%3C/svg%3E"
        h="100vh"
      >
        <Container size={1100} h="100%">
          <Group h="100%" align="center" justify="space-between" py={40}>
            <Stack gap="sm" maw={460}>
              <Group gap="xs">
                <IconLockOpen2 size={18} />
                <Text fw={600}>{t('common.appName')}</Text>
              </Group>
              <Title order={1}>{t('login.title')}</Title>
              <Text c="dimmed" size="lg">
                {t('login.subtitle')}
              </Text>
              <Card withBorder radius="lg" p="lg" mt="md" bg="var(--mantine-color-body)">
                <Text fw={600}>{t('login.hintTitle')}</Text>
                <Text size="sm" c="dimmed" mt={6}>
                  {t('login.hintBody')}
                </Text>
              </Card>
            </Stack>

            <Paper withBorder radius="lg" p="xl" w={420} shadow="sm">
              <Stack>
                <Group justify="space-between">
                  <Text fw={700}>{t('common.demo')}</Text>
                  <Group gap={6}>
                    <Anchor
                      component="button"
                      type="button"
                      size="sm"
                      onClick={() => void setLanguage(language === 'es' ? 'en' : 'es')}
                    >
                      {language === 'es' ? 'EN' : 'ES'}
                    </Anchor>
                    <Anchor
                      component="button"
                      type="button"
                      size="sm"
                      onClick={() =>
                        setColorScheme(colorScheme === 'dark' ? 'light' : 'dark')
                      }
                    >
                      {colorScheme === 'dark' ? (
                        <Group gap={4}>
                          <IconSun size={14} />
                          <Text size="sm">{t('common.light')}</Text>
                        </Group>
                      ) : (
                        <Group gap={4}>
                          <IconMoon size={14} />
                          <Text size="sm">{t('common.dark')}</Text>
                        </Group>
                      )}
                    </Anchor>
                  </Group>
                </Group>

                <Button
                  size="md"
                  radius="md"
                  rightSection={<IconArrowRight size={18} />}
                  onClick={() => {
                    login();
                    const next = params.get('next');
                    navigate(next ? decodeURIComponent(next) : '/', { replace: true });
                  }}
                >
                  {t('login.cta')}
                </Button>

                <Text size="xs" c="dimmed" ta="center">
                  {t('login.subtitle')}
                </Text>
              </Stack>
            </Paper>
          </Group>
        </Container>
      </BackgroundImage>
    </Box>
  );
}
