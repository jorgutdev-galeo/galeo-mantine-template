import {
  Button,
  Card,
  Container,
  Group,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { modals } from '@mantine/modals';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export function ModalsExamplesPage() {
  const { t } = useTranslation();
  const [name, setName] = useState('');

  return (
    <Container size={1100}>
      <Stack gap="md">
        <Stack gap={2}>
          <Title order={2}>{t('modals.title')}</Title>
          <Text c="dimmed">{t('modals.subtitle')}</Text>
        </Stack>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('modals.examples.basic.title')}</Text>
              <Text size="sm" c="dimmed">
                {t('modals.examples.basic.description')}
              </Text>
              <Button
                variant="light"
                onClick={() =>
                  modals.open({
                    title: t('modals.examples.basic.modalTitle'),
                    children: (
                      <Text size="sm">{t('modals.examples.basic.modalBody')}</Text>
                    ),
                  })
                }
              >
                {t('modals.open')}
              </Button>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('modals.examples.confirm.title')}</Text>
              <Text size="sm" c="dimmed">
                {t('modals.examples.confirm.description')}
              </Text>
              <Button
                color="red"
                variant="light"
                onClick={() =>
                  modals.openConfirmModal({
                    title: t('modals.examples.confirm.modalTitle'),
                    children: (
                      <Text size="sm">{t('modals.examples.confirm.modalBody')}</Text>
                    ),
                    labels: {
                      confirm: t('modals.confirm'),
                      cancel: t('modals.cancel'),
                    },
                    confirmProps: { color: 'red' },
                    onConfirm: () =>
                      modals.open({
                        title: t('modals.examples.confirm.afterTitle'),
                        children: (
                          <Text size="sm">{t('modals.examples.confirm.afterBody')}</Text>
                        ),
                      }),
                  })
                }
              >
                {t('modals.open')}
              </Button>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('modals.examples.stacked.title')}</Text>
              <Text size="sm" c="dimmed">
                {t('modals.examples.stacked.description')}
              </Text>
              <Button
                variant="light"
                onClick={() => {
                  const firstId = modals.open({
                    title: t('modals.examples.stacked.firstTitle'),
                    children: (
                      <Stack gap="sm">
                        <Text size="sm">{t('modals.examples.stacked.firstBody')}</Text>
                        <Group justify="flex-end">
                          <Button
                            onClick={() =>
                              modals.open({
                                title: t('modals.examples.stacked.secondTitle'),
                                children: (
                                  <Text size="sm">
                                    {t('modals.examples.stacked.secondBody')}
                                  </Text>
                                ),
                              })
                            }
                          >
                            {t('modals.examples.stacked.openSecond')}
                          </Button>
                          <Button variant="default" onClick={() => modals.close(firstId)}>
                            {t('modals.close')}
                          </Button>
                        </Group>
                      </Stack>
                    ),
                  });
                }}
              >
                {t('modals.open')}
              </Button>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('modals.examples.form.title')}</Text>
              <Text size="sm" c="dimmed">
                {t('modals.examples.form.description')}
              </Text>
              <Button
                variant="light"
                onClick={() => {
                  setName('');
                  modals.open({
                    title: t('modals.examples.form.modalTitle'),
                    children: (
                      <Stack gap="sm">
                        <TextInput
                          label={t('modals.examples.form.nameLabel')}
                          placeholder={t('modals.examples.form.namePlaceholder')}
                          value={name}
                          onChange={(e) => setName(e.currentTarget.value)}
                        />
                        <Group justify="flex-end">
                          <Button
                            onClick={() => {
                              modals.closeAll();
                              modals.open({
                                title: t('modals.examples.form.afterTitle'),
                                children: (
                                  <Text size="sm">
                                    {t('modals.examples.form.afterBody', {
                                      name: name || t('modals.examples.form.anonymous'),
                                    })}
                                  </Text>
                                ),
                              });
                            }}
                          >
                            {t('modals.save')}
                          </Button>
                        </Group>
                      </Stack>
                    ),
                  });
                }}
              >
                {t('modals.open')}
              </Button>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('modals.examples.centered.title')}</Text>
              <Text size="sm" c="dimmed">
                {t('modals.examples.centered.description')}
              </Text>
              <Button
                variant="light"
                onClick={() =>
                  modals.open({
                    title: t('modals.examples.centered.modalTitle'),
                    centered: true,
                    radius: 'lg',
                    children: (
                      <Text size="sm">{t('modals.examples.centered.modalBody')}</Text>
                    ),
                  })
                }
              >
                {t('modals.open')}
              </Button>
            </Stack>
          </Card>
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
