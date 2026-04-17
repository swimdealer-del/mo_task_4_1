// routes/profile.tsx
import {
  Container,
  Title,
  Text,
  Stack,
  Grid,
  Card,
  Avatar,
  Group,
  Badge,
  Button,
  Divider,
  TextInput,
  Tabs,
  Switch,
  Progress,
  SimpleGrid,
} from '@mantine/core';

// --------------------
// Mock data
// --------------------

const user = {
  name: 'Huh Dev',
  email: 'huh@example.com',
  role: 'Pro User',
  avatar: '',
  plan: 'Pro VPN',
  usage: 68,
};

const devices = [
  { name: 'MacBook Pro', status: 'Active' },
  { name: 'iPhone 15', status: 'Active' },
  { name: 'Windows PC', status: 'Offline' },
];

const sessions = [
  { location: 'Germany', ip: '145.12.44.21' },
  { location: 'Netherlands', ip: '96.203.12.9' },
  { location: 'Poland', ip: '86.64.21.10' },
];

// --------------------
// Internal components
// --------------------

function ProfileCard() {
  return (
    <Card withBorder radius="md" padding="lg">
      <Stack align="center">
        <Avatar radius="xl" size={90} />

        <Stack gap={2} align="center">
          <Title order={3}>{user.name}</Title>
          <Text size="sm" c="dimmed">
            {user.email}
          </Text>
        </Stack>

        <Badge variant="light">{user.role}</Badge>
        <Badge color="blue">{user.plan}</Badge>

        <Divider my="sm" />

        <Text size="sm" c="dimmed">
          VPN usage
        </Text>

        <Progress value={user.usage} w="100%" />
        <Text size="xs" c="dimmed">
          {user.usage}% used this month
        </Text>

        <Button fullWidth mt="md">
          Edit profile
        </Button>
      </Stack>
    </Card>
  );
}

function DeviceCard({ name, status }: { name: string; status: string }) {
  return (
    <Card withBorder radius="md" padding="md">
      <Group justify="space-between">
        <Text fw={500}>{name}</Text>
        <Badge color={status === 'Active' ? 'green' : 'gray'}>{status}</Badge>
      </Group>
    </Card>
  );
}

function SessionCard({ location, ip }: { location: string; ip: string }) {
  return (
    <Card withBorder radius="md" padding="md">
      <Stack gap={4}>
        <Group justify="space-between">
          <Text fw={500}>{location}</Text>
          <Badge variant="light">Active</Badge>
        </Group>
        <Text size="sm" c="dimmed">
          IP: {ip}
        </Text>
      </Stack>
    </Card>
  );
}

function SettingsTab() {
  return (
    <Card withBorder padding="lg" radius="md">
      <Stack>
        <Title order={4}>Settings</Title>

        <TextInput label="Username" defaultValue={user.name} />
        <TextInput label="Email" defaultValue={user.email} />

        <Switch label="Enable 2FA" />
        <Switch label="Email notifications" />

        <Button mt="md">Save changes</Button>
      </Stack>
    </Card>
  );
}

// --------------------
// Page
// --------------------

export default function ProfilePage() {
  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        {/* Header */}
        <Stack>
          <Title order={1}>Profile</Title>
          <Text c="dimmed">Управление аккаунтом, устройствами и VPN-сессиями.</Text>
        </Stack>

        <Divider />

        <Grid>
          {/* Left side */}
          <Grid.Col span={{ base: 12, md: 4 }}>
            <ProfileCard />
          </Grid.Col>

          {/* Right side */}
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Tabs defaultValue="devices">
              <Tabs.List>
                <Tabs.Tab value="devices">Devices</Tabs.Tab>
                <Tabs.Tab value="sessions">Sessions</Tabs.Tab>
                <Tabs.Tab value="settings">Settings</Tabs.Tab>
              </Tabs.List>

              {/* Devices */}
              <Tabs.Panel value="devices" pt="lg">
                <SimpleGrid cols={{ base: 1, sm: 2 }}>
                  {devices.map((d) => (
                    <DeviceCard key={d.name} {...d} />
                  ))}
                </SimpleGrid>
              </Tabs.Panel>

              {/* Sessions */}
              <Tabs.Panel value="sessions" pt="lg">
                <Stack>
                  {sessions.map((s) => (
                    <SessionCard key={s.ip} {...s} />
                  ))}
                </Stack>
              </Tabs.Panel>

              {/* Settings */}
              <Tabs.Panel value="settings" pt="lg">
                <SettingsTab />
              </Tabs.Panel>
            </Tabs>
          </Grid.Col>
        </Grid>

        {/* Footer */}
        <Card withBorder radius="md" padding="lg">
          <Group justify="space-between">
            <Text size="sm" c="dimmed">
              Account dashboard
            </Text>
            <Button variant="light" color="red">
              Logout
            </Button>
          </Group>
        </Card>
      </Stack>
    </Container>
  );
}
