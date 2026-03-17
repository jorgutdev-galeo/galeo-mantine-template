import { Button, Card, Group, Stack, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';

export function EmptyState(props: {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <Card withBorder radius="lg" p="lg">
      <Stack gap="sm" align="flex-start">
        {props.icon ? <Group>{props.icon}</Group> : null}
        <Stack gap={2}>
          <Title order={4}>{props.title}</Title>
          {props.description ? (
            <Text c="dimmed" size="sm">
              {props.description}
            </Text>
          ) : null}
        </Stack>
        {props.action ? (
          <Button variant="light" onClick={props.action.onClick}>
            {props.action.label}
          </Button>
        ) : null}
      </Stack>
    </Card>
  );
}
