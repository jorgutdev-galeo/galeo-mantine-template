import {
  ActionIcon,
  AppShell,
  Box,
  Burger,
  Divider,
  Group,
  Menu,
  NavLink,
  Stack,
  Text,
  Title,
  Tooltip,
  useMantineColorScheme,
} from '@mantine/core';
import {
  IconAdjustments,
  IconCards,
  IconChevronDown,
  IconDashboard,
  IconMessageCircle2,
  IconHandClick,
  IconLanguage,
  IconListCheck,
  IconLogout,
  IconMenu2,
  IconMoon,
  IconSquareRoundedX,
  IconSun,
  IconTransitionTop,
} from '@tabler/icons-react';
import { useMemo, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { useAuth } from '../../shared/auth/useAuth';
import { useLanguage } from '../../shared/i18n/useLanguage';

export function DashboardLayout() {
  const [mobileOpened, setMobileOpened] = useState(false);
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const active = useMemo(() => location.pathname, [location.pathname]);

  return (
    <AppShell
      header={{ height: 64 }}
      navbar={{ width: 280, breakpoint: 'sm', collapsed: { mobile: !mobileOpened } }}
      footer={{ height: 44 }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group gap="sm">
            <Burger
              opened={mobileOpened}
              onClick={() => setMobileOpened((o) => !o)}
              hiddenFrom="sm"
              size="sm"
            />
            <Stack gap={0}>
              <Title order={4} lh={1.1}>
                {t('common.appName')}
              </Title>
              <Text size="xs" c="dimmed">
                {t('common.demo')}
              </Text>
            </Stack>
          </Group>

          <Group gap="xs">
            <Menu width={180} position="bottom-end" withinPortal>
              <Menu.Target>
                <ActionIcon variant="subtle" size="lg" aria-label={t('common.language')}>
                  <IconLanguage size={18} />
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Label>{t('common.language')}</Menu.Label>
                <Menu.Item
                  leftSection={<Text size="sm">ES</Text>}
                  onClick={() => void setLanguage('es')}
                  disabled={language === 'es'}
                >
                  Español
                </Menu.Item>
                <Menu.Item
                  leftSection={<Text size="sm">EN</Text>}
                  onClick={() => void setLanguage('en')}
                  disabled={language === 'en'}
                >
                  English
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>

            <Tooltip label={t('common.theme')}>
              <ActionIcon
                variant="subtle"
                size="lg"
                onClick={() => setColorScheme(colorScheme === 'dark' ? 'light' : 'dark')}
                aria-label={t('common.theme')}
              >
                {colorScheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
              </ActionIcon>
            </Tooltip>

            <Menu width={220} position="bottom-end" withinPortal>
              <Menu.Target>
                <ActionIcon variant="subtle" size="lg" aria-label="User menu">
                  <IconChevronDown size={18} />
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Label>{t('common.demo')}</Menu.Label>
                <Menu.Item
                  leftSection={<IconAdjustments size={16} />}
                  onClick={() => navigate('/settings')}
                >
                  {t('nav.settings')}
                </Menu.Item>
                <Divider />
                <Menu.Item
                  color="red"
                  leftSection={<IconLogout size={16} />}
                  onClick={() => {
                    logout();
                    navigate('/login', { replace: true });
                  }}
                >
                  {t('common.logout')}
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Stack gap="xs">
          <NavLink
            label={t('nav.overview')}
            leftSection={<IconDashboard size={18} />}
            active={active === '/'}
            onClick={() => navigate('/')}
          />
          <NavLink
            label={t('nav.settings')}
            leftSection={<IconAdjustments size={18} />}
            active={active === '/settings'}
            onClick={() => navigate('/settings')}
          />
          <NavLink
            label={t('nav.buttons')}
            leftSection={<IconHandClick size={18} />}
            active={active === '/buttons'}
            onClick={() => navigate('/buttons')}
          />
          <NavLink
            label={t('nav.cards')}
            leftSection={<IconCards size={18} />}
            active={active === '/cards'}
            onClick={() => navigate('/cards')}
          />
          <NavLink
            label={t('nav.feedback')}
            leftSection={<IconMessageCircle2 size={18} />}
            active={active === '/feedback'}
            onClick={() => navigate('/feedback')}
          />
          <NavLink
            label={t('nav.forms')}
            leftSection={<IconListCheck size={18} />}
            active={active === '/forms'}
            onClick={() => navigate('/forms')}
          />
          <NavLink
            label={t('nav.menu')}
            leftSection={<IconMenu2 size={18} />}
            active={active === '/menu'}
            onClick={() => navigate('/menu')}
          />
          <NavLink
            label={t('nav.modals')}
            leftSection={<IconSquareRoundedX size={18} />}
            active={active === '/modals'}
            onClick={() => navigate('/modals')}
          />
          <NavLink
            label={t('nav.transitions')}
            leftSection={<IconTransitionTop size={18} />}
            active={active === '/transitions'}
            onClick={() => navigate('/transitions')}
          />
          <Box flex={1} />
          <Text size="xs" c="dimmed">
            {t('common.appName')}
          </Text>
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>

      <AppShell.Footer>
        <Group h="100%" px="md" justify="space-between">
          <Text size="xs" c="dimmed">
            © {new Date().getFullYear()} {t('common.appName')}
          </Text>
          <Group gap="xs">
            <Text size="xs" c="dimmed">
              {language.toUpperCase()}
            </Text>
          </Group>
        </Group>
      </AppShell.Footer>
    </AppShell>
  );
}
