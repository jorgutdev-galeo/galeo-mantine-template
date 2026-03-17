import {
  Button,
  Card,
  Code,
  Container,
  Group,
  List,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconBolt, IconCheck, IconClipboard, IconSparkles } from '@tabler/icons-react';
import { notifications } from '@mantine/notifications';
import { useTranslation } from 'react-i18next';

export function DashboardPage() {
  const { t } = useTranslation();

  return (
    <Container size={1100}>
      <Stack gap="md">
        <Group justify="space-between" align="flex-end">
          <Stack gap={2}>
            <Title order={2}>{t('dashboard.title')}</Title>
            <Text c="dimmed">{t('dashboard.subtitle')}</Text>
          </Stack>
          <Button
            leftSection={<IconSparkles size={16} />}
            onClick={() =>
              notifications.show({
                title: t('common.demo'),
                message: 'Notifications provider is wired and ready.',
                icon: <IconCheck size={16} />,
              })
            }
          >
            {t('dashboard.quickActions')}
          </Button>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 3 }}>
          <Card withBorder radius="lg" p="lg">
            <Group gap="sm">
              <IconClipboard size={18} />
              <Text fw={700}>{t('dashboard.cards.starter.title')}</Text>
            </Group>
            <Text c="dimmed" size="sm" mt="sm">
              {t('dashboard.cards.starter.description')}
            </Text>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Group gap="sm">
              <IconBolt size={18} />
              <Text fw={700}>{t('dashboard.cards.i18n.title')}</Text>
            </Group>
            <Text c="dimmed" size="sm" mt="sm">
              {t('dashboard.cards.i18n.description')}
            </Text>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Group gap="sm">
              <IconSparkles size={18} />
              <Text fw={700}>{t('dashboard.cards.theming.title')}</Text>
            </Group>
            <Text c="dimmed" size="sm" mt="sm">
              {t('dashboard.cards.theming.description')}
            </Text>
          </Card>
        </SimpleGrid>

        <SimpleGrid cols={{ base: 1, md: 2 }}>
          <Card radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={800}>{t('dashboard.cheatsheet.title')}</Text>
              <Text size="sm" c="dimmed">
                {t('dashboard.cheatsheet.subtitle')}
              </Text>

              <List spacing="xs" size="sm">
                <List.Item>
                  <Text span fw={700}>
                    {t('dashboard.cheatsheet.items.spacing.title')}
                  </Text>{' '}
                  <Text span c="dimmed">
                    {t('dashboard.cheatsheet.items.spacing.body')}
                  </Text>
                  <Group gap="xs" mt={6}>
                    <Code>p</Code>
                    <Code>px</Code>
                    <Code>py</Code>
                    <Code>m</Code>
                    <Code>mt</Code>
                    <Code>gap</Code>
                  </Group>
                </List.Item>

                <List.Item>
                  <Text span fw={700}>
                    {t('dashboard.cheatsheet.items.appearance.title')}
                  </Text>{' '}
                  <Text span c="dimmed">
                    {t('dashboard.cheatsheet.items.appearance.body')}
                  </Text>
                  <Group gap="xs" mt={6}>
                    <Code>variant</Code>
                    <Code>color</Code>
                    <Code>radius</Code>
                    <Code>size</Code>
                    <Code>withBorder</Code>
                    <Code>shadow</Code>
                  </Group>
                </List.Item>

                <List.Item>
                  <Text span fw={700}>
                    {t('dashboard.cheatsheet.items.responsive.title')}
                  </Text>{' '}
                  <Text span c="dimmed">
                    {t('dashboard.cheatsheet.items.responsive.body')}
                  </Text>
                  <Group gap="xs" mt={6}>
                    <Code>hiddenFrom</Code>
                    <Code>visibleFrom</Code>
                    <Code>w</Code>
                    <Code>maw</Code>
                    <Code>miw</Code>
                  </Group>
                </List.Item>

                <List.Item>
                  <Text span fw={700}>
                    {t('dashboard.cheatsheet.items.styles.title')}
                  </Text>{' '}
                  <Text span c="dimmed">
                    {t('dashboard.cheatsheet.items.styles.body')}
                  </Text>
                  <Group gap="xs" mt={6}>
                    <Code>styles</Code>
                    <Code>classNames</Code>
                    <Code>vars</Code>
                    <Code>unstyled</Code>
                  </Group>
                </List.Item>
              </List>
            </Stack>
          </Card>

          <Card radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={800}>{t('dashboard.theme.title')}</Text>
              <Text size="sm" c="dimmed">
                {t('dashboard.theme.subtitle')}
              </Text>

              <Stack gap={6}>
                <Text size="sm" fw={700}>
                  {t('dashboard.theme.where')}
                </Text>
                <Code>{'src/app/theme/theme.ts'}</Code>
              </Stack>

              <Stack gap={6}>
                <Text size="sm" fw={700}>
                  {t('dashboard.theme.exampleTitle')}
                </Text>
                <Code block>
                  {`export const theme = createTheme({
  primaryColor: 'indigo',
  defaultRadius: 'md',
  components: {
    Card: { defaultProps: { withBorder: true, radius: 'lg' } },
    Button: { defaultProps: { radius: 'md' } },
  },
});`}
                </Code>
              </Stack>

              <Text size="sm" c="dimmed">
                {t('dashboard.theme.note')}
              </Text>
            </Stack>
          </Card>
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
