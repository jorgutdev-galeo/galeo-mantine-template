import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Group,
  NumberInput,
  Select,
  SimpleGrid,
  Slider,
  Stack,
  Switch,
  Text,
  Title,
  Transition,
} from '@mantine/core';
import { IconPlayerPlay, IconPlayerStop } from '@tabler/icons-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const TRANSITIONS = [
  'fade',
  'scale',
  'scale-y',
  'scale-x',
  'skew-up',
  'skew-down',
  'rotate-left',
  'rotate-right',
  'slide-down',
  'slide-up',
  'slide-left',
  'slide-right',
  'pop',
  'pop-top-left',
  'pop-top-right',
  'pop-bottom-left',
  'pop-bottom-right',
] as const;

type TransitionName = (typeof TRANSITIONS)[number];

const TIMING_FUNCTIONS = [
  'ease',
  'ease-in',
  'ease-out',
  'ease-in-out',
  'linear',
  'cubic-bezier(0.34, 1.56, 0.64, 1)',
] as const;

export function TransitionsShowcasePage() {
  const { t } = useTranslation();

  const [mounted, setMounted] = useState(true);
  const [keepMounted, setKeepMounted] = useState(false);
  const [transition, setTransition] = useState<TransitionName>('pop');
  const [duration, setDuration] = useState(200);
  const [timingFunction, setTimingFunction] =
    useState<(typeof TIMING_FUNCTIONS)[number]>('ease');
  const [delay, setDelay] = useState(0);

  const transitionOptions = useMemo(
    () => TRANSITIONS.map((tr) => ({ value: tr, label: tr })),
    [],
  );

  return (
    <Container size={1100}>
      <Stack gap="md">
        <Group justify="space-between" align="flex-end">
          <Stack gap={2}>
            <Title order={2}>{t('transitions.title')}</Title>
            <Text c="dimmed">{t('transitions.subtitle')}</Text>
          </Stack>
          <Badge variant="light">Mantine Transition</Badge>
        </Group>

        <SimpleGrid cols={{ base: 1, md: 2 }}>
          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('transitions.sections.controls')}</Text>
              <Divider />

              <Group grow align="flex-end">
                <Select
                  label={t('transitions.fields.transition')}
                  data={transitionOptions}
                  value={transition}
                  onChange={(v) => v && setTransition(v as TransitionName)}
                  searchable
                />
                <Select
                  label={t('transitions.fields.timing')}
                  data={TIMING_FUNCTIONS.map((v) => ({ value: v, label: v }))}
                  value={timingFunction}
                  onChange={(v) => v && setTimingFunction(v as typeof timingFunction)}
                />
              </Group>

              <Stack gap={6}>
                <Group justify="space-between">
                  <Text size="sm">{t('transitions.fields.duration')}</Text>
                  <Text size="sm" c="dimmed">
                    {duration}ms
                  </Text>
                </Group>
                <Slider
                  min={0}
                  max={1000}
                  value={duration}
                  onChange={setDuration}
                  marks={[
                    { value: 0, label: '0' },
                    { value: 200, label: '200' },
                    { value: 500, label: '500' },
                    { value: 1000, label: '1000' },
                  ]}
                />
              </Stack>

              <Group grow align="flex-end">
                <NumberInput
                  label={t('transitions.fields.delay')}
                  value={delay}
                  onChange={(v) => setDelay(Number(v) || 0)}
                  min={0}
                  max={2000}
                  step={50}
                  suffix=" ms"
                />
                <Stack gap={6}>
                  <Switch
                    label={t('transitions.fields.keepMounted')}
                    checked={keepMounted}
                    onChange={(e) => setKeepMounted(e.currentTarget.checked)}
                  />
                  <Switch
                    label={t('transitions.fields.mounted')}
                    checked={mounted}
                    onChange={(e) => setMounted(e.currentTarget.checked)}
                  />
                </Stack>
              </Group>

              <Group>
                <Button
                  leftSection={<IconPlayerPlay size={16} />}
                  onClick={() => setMounted(true)}
                >
                  {t('transitions.actions.show')}
                </Button>
                <Button
                  variant="light"
                  leftSection={<IconPlayerStop size={16} />}
                  onClick={() => setMounted(false)}
                >
                  {t('transitions.actions.hide')}
                </Button>
              </Group>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Group justify="space-between">
                <Text fw={700}>{t('transitions.sections.preview')}</Text>
                <Badge variant="light">
                  {transition} • {duration}ms
                </Badge>
              </Group>
              <Divider />

              <Box
                p="md"
                style={(theme) => ({
                  borderRadius: theme.radius.lg,
                  border: `1px dashed ${theme.colors.gray[6]}`,
                  minHeight: 220,
                  position: 'relative',
                  overflow: 'hidden',
                })}
              >
                <Transition
                  mounted={mounted}
                  transition={transition}
                  duration={duration}
                  timingFunction={timingFunction}
                  keepMounted={keepMounted}
                  exitDuration={duration}
                  enterDelay={delay}
                >
                  {(styles) => (
                    <Box
                      style={{
                        ...styles,
                        position: 'absolute',
                        inset: 24,
                      }}
                    >
                      <Card withBorder radius="lg" shadow="sm" p="lg" h="100%">
                        <Stack gap="xs" h="100%" justify="space-between">
                          <Stack gap={2}>
                            <Text fw={800}>{t('transitions.preview.title')}</Text>
                            <Text size="sm" c="dimmed">
                              {t('transitions.preview.subtitle')}
                            </Text>
                          </Stack>
                          <Group justify="space-between">
                            <Badge variant="light">
                              {t('transitions.preview.badge')}
                            </Badge>
                            <Button size="xs" variant="light">
                              {t('transitions.preview.cta')}
                            </Button>
                          </Group>
                        </Stack>
                      </Card>
                    </Box>
                  )}
                </Transition>
              </Box>

              <Text size="sm" c="dimmed">
                {t('transitions.hint')}
              </Text>
            </Stack>
          </Card>
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
