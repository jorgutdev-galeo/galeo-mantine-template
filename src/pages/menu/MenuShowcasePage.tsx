import {
  Badge,
  Button,
  Card,
  Container,
  Divider,
  Group,
  Menu,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import {
  IconChevronRight,
  IconDotsVertical,
  IconDownload,
  IconEdit,
  IconFile,
  IconFolder,
  IconLogout,
  IconPlus,
  IconTrash,
  IconUser,
} from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

export function MenuShowcasePage() {
  const { t } = useTranslation();

  return (
    <Container size={1100}>
      <Stack gap="md">
        <Group justify="space-between" align="flex-end">
          <Stack gap={2}>
            <Title order={2}>{t('menu.title')}</Title>
            <Text c="dimmed">{t('menu.subtitle')}</Text>
          </Stack>
          <Badge variant="light">{t('menu.badge')}</Badge>
        </Group>

        <SimpleGrid cols={{ base: 1, md: 2 }}>
          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('menu.sections.basic')}</Text>
              <Divider />
              <Text size="sm" c="dimmed">
                {t('menu.basic.description')}
              </Text>
              <Group>
                <Menu width={200} position="bottom-start" withArrow>
                  <Menu.Target>
                    <Button variant="light">{t('menu.actions.open')}</Button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Label>{t('menu.basic.label')}</Menu.Label>
                    <Menu.Item leftSection={<IconFile size={16} />}>
                      {t('menu.basic.newFile')}
                    </Menu.Item>
                    <Menu.Item leftSection={<IconFolder size={16} />}>
                      {t('menu.basic.newFolder')}
                    </Menu.Item>
                    <Menu.Divider />
                    <Menu.Item leftSection={<IconDownload size={16} />}>
                      {t('menu.basic.download')}
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Group>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('menu.sections.icons')}</Text>
              <Divider />
              <Text size="sm" c="dimmed">
                {t('menu.icons.description')}
              </Text>
              <Group>
                <Menu width={220} position="bottom-end" withArrow>
                  <Menu.Target>
                    <Button
                      variant="default"
                      leftSection={<IconDotsVertical size={16} />}
                    >
                      {t('menu.icons.trigger')}
                    </Button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item
                      leftSection={<IconUser size={16} />}
                      rightSection={<Text size="xs">⌘K</Text>}
                    >
                      {t('menu.icons.profile')}
                    </Menu.Item>
                    <Menu.Item
                      leftSection={<IconEdit size={16} />}
                      rightSection={<Text size="xs">⌘E</Text>}
                    >
                      {t('menu.icons.edit')}
                    </Menu.Item>
                    <Menu.Divider />
                    <Menu.Item leftSection={<IconLogout size={16} />} color="red">
                      {t('menu.icons.logout')}
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Group>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('menu.sections.nested')}</Text>
              <Divider />
              <Text size="sm" c="dimmed">
                {t('menu.nested.description')}
              </Text>
              <Group>
                <Menu width={220} position="bottom-start" trigger="hover">
                  <Menu.Target>
                    <Button variant="light" rightSection={<IconChevronRight size={16} />}>
                      {t('menu.nested.trigger')}
                    </Button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item leftSection={<IconPlus size={16} />}>
                      {t('menu.basic.newFile')}
                    </Menu.Item>
                    <Menu.Item leftSection={<IconFolder size={16} />}>
                      {t('menu.basic.newFolder')}
                    </Menu.Item>
                    <Menu.Divider />
                    <Menu
                      position="right-start"
                      offset={4}
                      width={180}
                      trigger="hover"
                      withinPortal
                    >
                      <Menu.Target>
                        <Menu.Item
                          leftSection={<IconFile size={16} />}
                          rightSection={<IconChevronRight size={16} />}
                        >
                          {t('menu.nested.more')}
                        </Menu.Item>
                      </Menu.Target>
                      <Menu.Dropdown>
                        <Menu.Item>{t('menu.nested.exportPdf')}</Menu.Item>
                        <Menu.Item>{t('menu.nested.exportDoc')}</Menu.Item>
                      </Menu.Dropdown>
                    </Menu>
                  </Menu.Dropdown>
                </Menu>
              </Group>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('menu.sections.states')}</Text>
              <Divider />
              <Text size="sm" c="dimmed">
                {t('menu.states.description')}
              </Text>
              <Group>
                <Menu width={200} position="bottom">
                  <Menu.Target>
                    <Button variant="outline">{t('menu.actions.open')}</Button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item>{t('menu.states.enabled')}</Menu.Item>
                    <Menu.Item disabled>{t('menu.states.disabled')}</Menu.Item>
                    <Menu.Divider />
                    <Menu.Item closeMenuOnClick={false}>
                      {t('menu.states.noClose')}
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Group>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('menu.sections.positions')}</Text>
              <Divider />
              <Text size="sm" c="dimmed">
                {t('menu.positions.description')}
              </Text>
              <Group gap="xs">
                <Menu width={160} position="bottom-start">
                  <Menu.Target>
                    <Button size="xs" variant="subtle">
                      bottom-start
                    </Button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item>{t('menu.basic.newFile')}</Menu.Item>
                    <Menu.Item>{t('menu.basic.newFolder')}</Menu.Item>
                  </Menu.Dropdown>
                </Menu>
                <Menu width={160} position="bottom-end">
                  <Menu.Target>
                    <Button size="xs" variant="subtle">
                      bottom-end
                    </Button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item>{t('menu.basic.newFile')}</Menu.Item>
                    <Menu.Item>{t('menu.basic.newFolder')}</Menu.Item>
                  </Menu.Dropdown>
                </Menu>
                <Menu width={160} position="top-start">
                  <Menu.Target>
                    <Button size="xs" variant="subtle">
                      top-start
                    </Button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item>{t('menu.basic.newFile')}</Menu.Item>
                    <Menu.Item>{t('menu.basic.newFolder')}</Menu.Item>
                  </Menu.Dropdown>
                </Menu>
                <Menu width={160} position="top-end">
                  <Menu.Target>
                    <Button size="xs" variant="subtle">
                      top-end
                    </Button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item>{t('menu.basic.newFile')}</Menu.Item>
                    <Menu.Item>{t('menu.basic.newFolder')}</Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Group>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('menu.sections.danger')}</Text>
              <Divider />
              <Text size="sm" c="dimmed">
                {t('menu.danger.description')}
              </Text>
              <Group>
                <Menu width={200} position="bottom-end">
                  <Menu.Target>
                    <Button
                      variant="light"
                      color="red"
                      leftSection={<IconTrash size={16} />}
                    >
                      {t('menu.danger.trigger')}
                    </Button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Label>{t('menu.danger.label')}</Menu.Label>
                    <Menu.Item color="red" leftSection={<IconTrash size={16} />}>
                      {t('menu.danger.delete')}
                    </Menu.Item>
                    <Menu.Item>{t('menu.actions.close')}</Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Group>
            </Stack>
          </Card>
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
