import { Group, Stack, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';

export function PageHeader(props: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  return (
    <Group justify="space-between" align="flex-end">
      <Stack gap={2}>
        <Title order={2}>{props.title}</Title>
        {props.subtitle ? <Text c="dimmed">{props.subtitle}</Text> : null}
      </Stack>
      {props.right}
    </Group>
  );
}
