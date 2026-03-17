import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Container,
  Divider,
  Group,
  Image,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
  useMantineColorScheme,
} from '@mantine/core';
import {
  IconArrowRight,
  IconBookmark,
  IconHeart,
  IconInfoCircle,
  IconSparkles,
  IconStar,
} from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

export function CardsShowcasePage() {
  const { t } = useTranslation();
  const { colorScheme } = useMantineColorScheme();

  return (
    <Container size={1100}>
      <Stack gap="md">
        <Group justify="space-between" align="flex-end">
          <Stack gap={2}>
            <Title order={2}>{t('cards.title')}</Title>
            <Text c="dimmed">{t('cards.subtitle')}</Text>
          </Stack>
          <Badge variant="light">{t('cards.badge')}</Badge>
        </Group>

        <SimpleGrid cols={{ base: 1, md: 2 }}>
          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Group justify="space-between">
                <Group gap="sm">
                  <ThemeIcon variant="light" radius="md">
                    <IconInfoCircle size={16} />
                  </ThemeIcon>
                  <Text fw={700}>{t('cards.sections.basic')}</Text>
                </Group>
                <Badge size="sm" variant="light">
                  withBorder
                </Badge>
              </Group>
              <Text size="sm" c="dimmed">
                {t('cards.basic.description')}
              </Text>
              <Group justify="flex-end">
                <Button variant="light" rightSection={<IconArrowRight size={16} />}>
                  {t('cards.basic.cta')}
                </Button>
              </Group>
            </Stack>
          </Card>

          <Card shadow="sm" radius="lg" p="lg" withBorder>
            <Stack gap="sm">
              <Group justify="space-between">
                <Text fw={700}>{t('cards.sections.actions')}</Text>
                <Group gap={6}>
                  <ActionIcon variant="subtle" aria-label={t('cards.actions.like')}>
                    <IconHeart size={18} />
                  </ActionIcon>
                  <ActionIcon variant="subtle" aria-label={t('cards.actions.save')}>
                    <IconBookmark size={18} />
                  </ActionIcon>
                </Group>
              </Group>
              <Divider />
              <Text size="sm" c="dimmed">
                {t('cards.actions.description')}
              </Text>
              <Group justify="space-between">
                <Badge variant="light" leftSection={<IconStar size={14} />}>
                  4.9
                </Badge>
                <Button variant="default">{t('cards.actions.open')}</Button>
              </Group>
            </Stack>
          </Card>

          <Card withBorder radius="lg" padding="lg">
            <Card.Section>
              <Image
                src="https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1200&q=60"
                h={160}
                alt="Gradient"
              />
            </Card.Section>

            <Stack gap="sm" mt="md">
              <Group justify="space-between" align="flex-start">
                <Stack gap={2}>
                  <Text fw={700}>{t('cards.sections.sectioned')}</Text>
                  <Text size="sm" c="dimmed">
                    {t('cards.sectioned.subtitle')}
                  </Text>
                </Stack>
                <Badge variant="light">Card.Section</Badge>
              </Group>
              <Text size="sm" c="dimmed">
                {t('cards.sectioned.description')}
              </Text>
              <Group justify="flex-end">
                <Button variant="light">{t('cards.sectioned.cta')}</Button>
              </Group>
            </Stack>
          </Card>

          <Card
            withBorder
            radius="lg"
            p="lg"
            style={(theme) => ({
              background:
                colorScheme === 'dark'
                  ? `linear-gradient(135deg, ${theme.colors.indigo[9]} 0%, ${theme.colors.cyan[9]} 100%)`
                  : `linear-gradient(135deg, ${theme.colors.indigo[1]} 0%, ${theme.colors.cyan[1]} 100%)`,
            })}
          >
            <Stack gap="sm">
              <Group justify="space-between">
                <Group gap="sm">
                  <ThemeIcon variant="filled" radius="md">
                    <IconSparkles size={16} />
                  </ThemeIcon>
                  <Text fw={800}>{t('cards.sections.highlight')}</Text>
                </Group>
                <Badge variant="filled">{t('cards.highlight.badge')}</Badge>
              </Group>
              <Text size="sm" c="dimmed">
                {t('cards.highlight.description')}
              </Text>
              <Group justify="flex-end">
                <Button
                  variant="white"
                  color="dark"
                  rightSection={<IconArrowRight size={16} />}
                >
                  {t('cards.highlight.cta')}
                </Button>
              </Group>
            </Stack>
          </Card>
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
