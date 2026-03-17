import {
  Alert,
  Badge,
  Button,
  Card,
  Container,
  Dialog,
  Divider,
  Group,
  Progress,
  RingProgress,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
  Title,
  Notification,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconAlertCircle, IconCheck, IconInfoCircle, IconX } from '@tabler/icons-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export function FeedbackShowcasePage() {
  const { t } = useTranslation();
  const [dialogOpened, setDialogOpened] = useState(false);

  return (
    <Container size={1100}>
      <Stack gap="md">
        <Group justify="space-between" align="flex-end">
          <Stack gap={2}>
            <Title order={2}>{t('feedback.title')}</Title>
            <Text c="dimmed">{t('feedback.subtitle')}</Text>
          </Stack>
          <Badge variant="light">{t('feedback.badge')}</Badge>
        </Group>

        <SimpleGrid cols={{ base: 1, md: 2 }}>
          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('feedback.sections.alerts')}</Text>
              <Divider />

              <Alert
                variant="light"
                color="blue"
                title={t('feedback.alerts.info.title')}
                icon={<IconInfoCircle size={18} />}
              >
                {t('feedback.alerts.info.body')}
              </Alert>

              <Alert
                variant="light"
                color="red"
                title={t('feedback.alerts.error.title')}
                icon={<IconAlertCircle size={18} />}
              >
                {t('feedback.alerts.error.body')}
              </Alert>

              <Alert
                variant="filled"
                color="teal"
                title={t('feedback.alerts.success.title')}
                icon={<IconCheck size={18} />}
              >
                {t('feedback.alerts.success.body')}
              </Alert>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Group justify="space-between" align="flex-start">
                <Stack gap={2}>
                  <Text fw={700}>{t('feedback.sections.dialog')}</Text>
                  <Text size="sm" c="dimmed">
                    {t('feedback.dialog.description')}
                  </Text>
                </Stack>
                <Button variant="light" onClick={() => setDialogOpened((v) => !v)}>
                  {dialogOpened
                    ? t('feedback.actions.close')
                    : t('feedback.actions.open')}
                </Button>
              </Group>
              <Divider />

              <Text size="sm" c="dimmed">
                {t('feedback.dialog.hint')}
              </Text>

              <Dialog
                opened={dialogOpened}
                withCloseButton
                onClose={() => setDialogOpened(false)}
                size="lg"
                radius="md"
              >
                <Stack gap="sm">
                  <Text fw={700}>{t('feedback.dialog.title')}</Text>
                  <Text size="sm" c="dimmed">
                    {t('feedback.dialog.body')}
                  </Text>
                  <Group justify="flex-end">
                    <Button variant="default" onClick={() => setDialogOpened(false)}>
                      {t('feedback.actions.gotIt')}
                    </Button>
                  </Group>
                </Stack>
              </Dialog>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Group justify="space-between" align="flex-start">
                <Stack gap={2}>
                  <Text fw={700}>{t('feedback.sections.notifications')}</Text>
                  <Text size="sm" c="dimmed">
                    {t('feedback.notifications.description')}
                  </Text>
                </Stack>
                <Group gap="xs">
                  <Button
                    size="xs"
                    onClick={() =>
                      notifications.show({
                        title: t('feedback.notifications.toastTitle'),
                        message: t('feedback.notifications.toastBody'),
                        icon: <IconCheck size={16} />,
                      })
                    }
                  >
                    {t('feedback.actions.toast')}
                  </Button>
                </Group>
              </Group>

              <Divider />

              <Notification
                icon={<IconCheck size={18} />}
                color="teal"
                title={t('feedback.notifications.inline.successTitle')}
                onClose={() => {}}
              >
                {t('feedback.notifications.inline.successBody')}
              </Notification>

              <Notification
                icon={<IconX size={18} />}
                color="red"
                title={t('feedback.notifications.inline.errorTitle')}
                onClose={() => {}}
              >
                {t('feedback.notifications.inline.errorBody')}
              </Notification>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('feedback.sections.progress')}</Text>
              <Divider />

              <Stack gap={6}>
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">
                    {t('feedback.progress.basic')}
                  </Text>
                  <Text size="sm" fw={600}>
                    62%
                  </Text>
                </Group>
                <Progress value={62} radius="xl" />
              </Stack>

              <Stack gap={6} mt="sm">
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">
                    {t('feedback.progress.striped')}
                  </Text>
                  <Text size="sm" fw={600}>
                    42%
                  </Text>
                </Group>
                <Progress value={42} striped animated radius="xl" />
              </Stack>

              <Divider my="xs" />

              <Group justify="space-between" align="center">
                <Stack gap={2}>
                  <Text fw={700}>{t('feedback.ring.title')}</Text>
                  <Text size="sm" c="dimmed">
                    {t('feedback.ring.subtitle')}
                  </Text>
                </Stack>
                <RingProgress
                  size={120}
                  thickness={12}
                  sections={[
                    { value: 55, color: 'indigo' },
                    { value: 20, color: 'cyan' },
                  ]}
                  label={
                    <Text ta="center" fw={800} size="lg">
                      75%
                    </Text>
                  }
                />
              </Group>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('feedback.sections.skeleton')}</Text>
              <Divider />

              <Group wrap="nowrap" align="flex-start">
                <Skeleton height={48} circle />
                <Stack gap={8} style={{ flex: 1 }}>
                  <Skeleton height={12} radius="xl" />
                  <Skeleton height={12} radius="xl" width="70%" />
                  <Skeleton height={12} radius="xl" width="85%" />
                </Stack>
              </Group>

              <Skeleton height={160} radius="lg" />
              <Group>
                <Skeleton height={36} radius="md" width={120} />
                <Skeleton height={36} radius="md" width={120} />
              </Group>
            </Stack>
          </Card>
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
