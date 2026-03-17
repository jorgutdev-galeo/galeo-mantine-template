import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Container,
  Divider,
  Group,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import {
  IconArrowRight,
  IconBolt,
  IconCheck,
  IconCircleX,
  IconDownload,
  IconHeart,
  IconPlus,
  IconSettings,
} from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

const COLORS = [
  'indigo',
  'blue',
  'teal',
  'green',
  'yellow',
  'orange',
  'red',
  'grape',
] as const;
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
const VARIANTS = [
  'filled',
  'light',
  'outline',
  'subtle',
  'transparent',
  'default',
] as const;

export function ButtonsShowcasePage() {
  const { t } = useTranslation();

  return (
    <Container size={1100}>
      <Stack gap="md">
        <Group justify="space-between" align="flex-end">
          <Stack gap={2}>
            <Title order={2}>{t('buttons.title')}</Title>
            <Text c="dimmed">{t('buttons.subtitle')}</Text>
          </Stack>
          <Badge variant="light">{t('buttons.badge')}</Badge>
        </Group>

        <SimpleGrid cols={{ base: 1, md: 2 }}>
          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Group justify="space-between">
                <Text fw={700}>{t('buttons.sections.variants')}</Text>
                <ThemeIcon variant="light" radius="md">
                  <IconSettings size={16} />
                </ThemeIcon>
              </Group>
              <Divider />
              <Stack gap="xs">
                {VARIANTS.map((variant) => (
                  <Group key={variant} justify="space-between">
                    <Text size="sm" c="dimmed">
                      {variant}
                    </Text>
                    <Group>
                      <Button variant={variant} leftSection={<IconPlus size={16} />}>
                        {t('buttons.cta')}
                      </Button>
                      <Button variant={variant} disabled>
                        {t('buttons.disabled')}
                      </Button>
                    </Group>
                  </Group>
                ))}
              </Stack>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Group justify="space-between">
                <Text fw={700}>{t('buttons.sections.colors')}</Text>
                <ThemeIcon variant="light" radius="md">
                  <IconHeart size={16} />
                </ThemeIcon>
              </Group>
              <Divider />
              <SimpleGrid cols={{ base: 2, sm: 4 }}>
                {COLORS.map((color) => (
                  <Button key={color} color={color} variant="filled">
                    {color}
                  </Button>
                ))}
              </SimpleGrid>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Group justify="space-between">
                <Text fw={700}>{t('buttons.sections.sizes')}</Text>
                <ThemeIcon variant="light" radius="md">
                  <IconBolt size={16} />
                </ThemeIcon>
              </Group>
              <Divider />
              <Stack gap="xs">
                {SIZES.map((size) => (
                  <Group key={size} justify="space-between" align="center">
                    <Text size="sm" c="dimmed">
                      {size}
                    </Text>
                    <Group>
                      <Button size={size} leftSection={<IconDownload size={16} />}>
                        {t('buttons.download')}
                      </Button>
                      <Button
                        size={size}
                        variant="light"
                        rightSection={<IconArrowRight size={16} />}
                      >
                        {t('buttons.continue')}
                      </Button>
                    </Group>
                  </Group>
                ))}
              </Stack>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Group justify="space-between">
                <Text fw={700}>{t('buttons.sections.states')}</Text>
                <ThemeIcon variant="light" radius="md">
                  <IconCheck size={16} />
                </ThemeIcon>
              </Group>
              <Divider />
              <Group>
                <Button loading>{t('buttons.loading')}</Button>
                <Button
                  variant="outline"
                  color="red"
                  leftSection={<IconCircleX size={16} />}
                >
                  {t('buttons.danger')}
                </Button>
                <Button variant="light" fullWidth>
                  {t('buttons.fullWidth')}
                </Button>
              </Group>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Group justify="space-between">
                <Text fw={700}>{t('buttons.sections.gradient')}</Text>
                <ThemeIcon variant="light" radius="md">
                  <IconHeart size={16} />
                </ThemeIcon>
              </Group>
              <Divider />
              <Group>
                <Button
                  variant="gradient"
                  gradient={{ from: 'indigo', to: 'cyan' }}
                  rightSection={<IconArrowRight size={16} />}
                >
                  {t('buttons.gradient')}
                </Button>
                <Button
                  variant="gradient"
                  gradient={{ from: 'grape', to: 'pink', deg: 35 }}
                  leftSection={<IconPlus size={16} />}
                >
                  {t('buttons.create')}
                </Button>
              </Group>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Group justify="space-between">
                <Text fw={700}>{t('buttons.sections.actionIcons')}</Text>
                <ThemeIcon variant="light" radius="md">
                  <IconSettings size={16} />
                </ThemeIcon>
              </Group>
              <Divider />
              <Group>
                <ActionIcon variant="filled" size="lg" aria-label="Settings">
                  <IconSettings size={18} />
                </ActionIcon>
                <ActionIcon variant="light" size="lg" color="indigo" aria-label="Add">
                  <IconPlus size={18} />
                </ActionIcon>
                <ActionIcon variant="outline" size="lg" color="red" aria-label="Close">
                  <IconCircleX size={18} />
                </ActionIcon>
                <ActionIcon variant="subtle" size="lg" aria-label="Favorite">
                  <IconHeart size={18} />
                </ActionIcon>
              </Group>
            </Stack>
          </Card>
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
