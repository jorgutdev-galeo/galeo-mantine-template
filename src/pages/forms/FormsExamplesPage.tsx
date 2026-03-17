import {
  Button,
  Card,
  Container,
  Group,
  PasswordInput,
  Select,
  SimpleGrid,
  Stack,
  Switch,
  Text,
  TextInput,
  ThemeIcon,
  Title,
} from '@mantine/core';
import { DateInput } from '@mantine/dates';
import { useForm } from '@mantine/form';
import { IconBuilding, IconCheck, IconMail, IconUser } from '@tabler/icons-react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { notifications } from '@mantine/notifications';
import { Autocomplete } from '@mantine/core';

type AutocompleteMeta = { description: string; icon: 'user' | 'org' };

const AUTOCOMPLETE_VALUES = ['Galeo Tech', 'Artists Federation', 'Jorge Gutierrez'] as const;
type AutocompleteValue = (typeof AUTOCOMPLETE_VALUES)[number];

function isAutocompleteValue(value: string): value is AutocompleteValue {
  return (AUTOCOMPLETE_VALUES as readonly string[]).includes(value);
}

export function FormsExamplesPage() {
  const { t } = useTranslation();

  const autocompleteData = useMemo(
    () => AUTOCOMPLETE_VALUES.map((value) => ({ value })),
    [],
  );

  const AUTOCOMPLETE_META: Record<AutocompleteValue, AutocompleteMeta> = {
    'Galeo Tech': { description: t('forms.autocomplete.options.galeo'), icon: 'org' },
    'Artists Federation': {
      description: t('forms.autocomplete.options.federation'),
      icon: 'org',
    },
    'Jorge Gutierrez': { description: t('forms.autocomplete.options.jorge'), icon: 'user' },
  };

  function renderAutocompleteOption(input: { option: { value: string } }) {
    const value = input.option.value;
    const meta = isAutocompleteValue(value) ? AUTOCOMPLETE_META[value] : null;

    return (
      <Group gap="sm" wrap="nowrap">
        <ThemeIcon variant="light" radius="md">
          {meta?.icon === 'org' ? <IconBuilding size={16} /> : <IconUser size={16} />}
        </ThemeIcon>
        <Stack gap={0}>
          <Text fw={600} size="sm">
            {value}
          </Text>
          <Text size="xs" c="dimmed">
            {meta?.description ?? ''}
          </Text>
        </Stack>
      </Group>
    );
  }

  const form = useForm({
    mode: 'uncontrolled',
    initialValues: {
      email: '',
      password: '',
      role: 'admin',
      startDate: null as Date | null,
      companyOrPerson: '',
      marketing: true,
    },
    validate: {
      email: (value) =>
        /^\S+@\S+\.\S+$/.test(value) ? null : t('forms.validation.email'),
      password: (value) => (value.length >= 6 ? null : t('forms.validation.password')),
      companyOrPerson: (value) =>
        value.trim().length ? null : t('forms.validation.autocomplete'),
    },
  });

  return (
    <Container size={1100}>
      <Stack gap="md">
        <Stack gap={2}>
          <Title order={2}>{t('forms.title')}</Title>
          <Text c="dimmed">{t('forms.subtitle')}</Text>
        </Stack>

        <SimpleGrid cols={{ base: 1, md: 2 }}>
          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Group justify="space-between">
                <Text fw={700}>{t('forms.examples.basic.title')}</Text>
                <Text size="xs" c="dimmed">
                  @mantine/form
                </Text>
              </Group>

              <form
                onSubmit={form.onSubmit((values) => {
                  notifications.show({
                    title: t('forms.examples.basic.savedTitle'),
                    message: t('forms.examples.basic.savedBody', {
                      email: values.email,
                      role: values.role,
                    }),
                    icon: <IconCheck size={16} />,
                  });
                })}
              >
                <Stack gap="sm">
                  <TextInput
                    withAsterisk
                    label={t('forms.fields.email')}
                    placeholder="name@company.com"
                    leftSection={<IconMail size={16} />}
                    key={form.key('email')}
                    {...form.getInputProps('email')}
                  />

                  <PasswordInput
                    withAsterisk
                    label={t('forms.fields.password')}
                    placeholder="••••••••"
                    key={form.key('password')}
                    {...form.getInputProps('password')}
                  />

                  <Select
                    label={t('forms.fields.role')}
                    data={[
                      { value: 'admin', label: t('forms.roles.admin') },
                      { value: 'editor', label: t('forms.roles.editor') },
                      { value: 'viewer', label: t('forms.roles.viewer') },
                    ]}
                    key={form.key('role')}
                    {...form.getInputProps('role')}
                  />

                  <DateInput
                    label={t('forms.fields.startDate')}
                    valueFormat="DD/MM/YYYY"
                    placeholder="DD/MM/YYYY"
                    clearable
                    key={form.key('startDate')}
                    {...form.getInputProps('startDate')}
                  />

                  <Switch
                    label={t('forms.fields.marketing')}
                    key={form.key('marketing')}
                    {...form.getInputProps('marketing', { type: 'checkbox' })}
                  />

                  <Group justify="flex-end">
                    <Button type="submit">{t('forms.examples.basic.submit')}</Button>
                  </Group>
                </Stack>
              </form>
            </Stack>
          </Card>

          <Card withBorder radius="lg" p="lg">
            <Stack gap="sm">
              <Text fw={700}>{t('forms.examples.autocomplete.title')}</Text>
              <Text size="sm" c="dimmed">
                {t('forms.examples.autocomplete.description')}
              </Text>

              <Autocomplete
                withAsterisk
                label={t('forms.fields.companyOrPerson')}
                placeholder={t('forms.examples.autocomplete.placeholder')}
                data={autocompleteData}
                renderOption={renderAutocompleteOption}
                key={form.key('companyOrPerson')}
                {...form.getInputProps('companyOrPerson')}
              />

              <Group justify="flex-end">
                <Button
                  variant="light"
                  onClick={() => {
                    const result = form.validate();
                    if (result.hasErrors) return;
                    notifications.show({
                      title: t('forms.examples.autocomplete.savedTitle'),
                      message: t('forms.examples.autocomplete.savedBody', {
                        value: form.getValues().companyOrPerson,
                      }),
                      icon: <IconCheck size={16} />,
                    });
                  }}
                >
                  {t('forms.examples.autocomplete.useValue')}
                </Button>
              </Group>
            </Stack>
          </Card>
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
