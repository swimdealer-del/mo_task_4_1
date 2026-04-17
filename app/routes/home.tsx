
// routes/home.tsx
import {
  Container,
  Title,
  Text,
  Button,
  Group,
  Stack,
  Grid,
  Card,
  Badge,
  Progress,
  Avatar,
  Divider,
  RingProgress,
  SimpleGrid,
  ThemeIcon,
  Box,
  Center,    
} from '@mantine/core';

import {
  IconRocket,
  IconShieldCheck,
  IconUsers,
  IconServer,
  IconArrowRight,
  IconCheck,
} from '@tabler/icons-react';

// --------------------
// Mock data
// --------------------

const stats = [
  { label: 'Активные ноды', value: '24', icon: IconServer, color: 'blue' },
  { label: 'Пользователи онлайн', value: '12.4k', icon: IconUsers, color: 'teal' },
  { label: 'Аптайм', value: '99.98%', icon: IconShieldCheck, color: 'green' },
];

const plans = [
  {
    title: 'Starter',
    price: '$5',
    period: '/мес',
    popular: false,
    features: ['1 устройство', 'Базовая скорость', '1 регион', 'Стандартная поддержка'],
  },
  {
    title: 'Pro',
    price: '$12',
    period: '/мес',
    popular: true,
    features: ['5 устройств', 'Высокая скорость', 'Все регионы', 'Приоритетная поддержка'],
  },
  {
    title: 'Ultimate',
    price: '$25',
    period: '/мес',
    popular: false,
    features: ['Без ограничений', 'Максимальная скорость', 'Priority routing', 'VIP-поддержка'],
  },
];

const activity = [
  { name: 'Germany Node', load: 65, color: 'blue' },
  { name: 'Poland Node', load: 40, color: 'teal' },
  { name: 'Netherlands Node', load: 80, color: 'orange' },
];

// --------------------
// Internal components
// --------------------

function StatCard({ label, value, icon: Icon, color }: {
  label: string;
  value: string;
  icon: any;
  color: string;
}) {
  return (
    <Card withBorder radius="lg" padding="xl" className="transition-transform hover:-translate-y-1">
      <Group align="center" gap="md">
        <ThemeIcon size={52} radius="md" variant="light" color={color as any}>
          <Icon size={28} stroke={1.7} />
        </ThemeIcon>
        <Stack gap={2}>
          <Text size="sm" c="dimmed">{label}</Text>
          <Title order={3} size="h2" fw={700}>{value}</Title>
        </Stack>
      </Group>
    </Card>
  );
}

function PlanCard({ title, price, period, popular, features }: {
  title: string;
  price: string;
  period: string;
  popular: boolean;
  features: string[];
}) {
  return (
    <Card 
      withBorder 
      radius="lg" 
      padding="xl" 
      shadow={popular ? "md" : "sm"}
      className={`relative transition-transform hover:-translate-y-1 ${popular ? 'border-violet-500' : ''}`}
    >
      {popular && (
        <Badge 
          color="violet" 
          variant="filled" 
          radius="xl" 
          pos="absolute" 
          top={-12} 
          right={20}
        >
          Самый популярный
        </Badge>
      )}

      <Stack gap="lg">
        <div>
          <Text fw={600} size="lg">{title}</Text>
          <Group align="baseline" gap={4}>
            <Title order={2} fw={800}>{price}</Title>
            <Text c="dimmed" size="sm">{period}</Text>
          </Group>
        </div>

        <Stack gap="xs">
          {features.map((feature, index) => (
            <Group key={index} gap="xs">
              <ThemeIcon size={18} radius="xl" color="green" variant="light">
                <IconCheck size={14} />
              </ThemeIcon>
              <Text size="sm">{feature}</Text>
            </Group>
          ))}
        </Stack>

        <Button 
          fullWidth 
          size="lg" 
          variant={popular ? "filled" : "light"}
          rightSection={<IconArrowRight size={18} />}
        >
          Выбрать тариф
        </Button>
      </Stack>
    </Card>
  );
}

function NodeLoad({ name, load, color }: { name: string; load: number; color: string }) {
  return (
    <Card withBorder radius="lg" padding="xl" className="transition-transform hover:-translate-y-1">
      <Stack gap="md">
        <Group justify="space-between">
          <Text fw={500}>{name}</Text>
          <Badge variant="light" color={color as any}>{load}%</Badge>
        </Group>

        <Progress 
          value={load} 
          color={color as any} 
          size="lg" 
          radius="xl"
        />
      </Stack>
    </Card>
  );
}

// --------------------
// Main Page
// --------------------

export default function HomePage() {
  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        {/* Hero Section */}
        <Grid align="center" gutter="xl">
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap="lg">
              <Badge variant="light" color="violet" size="lg" radius="xl">
                Новый уровень приватности
              </Badge>

              <Title order={1} size={48} fw={800} lh={1.1}>
                Быстрый.<br />Безопасный.<br />Интеллектуальный VPN
              </Title>

              <Text size="xl" c="dimmed" maw={520}>
                Глобальная сеть нод, Web3-интеграция и умная маршрутизация для максимальной скорости и анонимности.
              </Text>

              <Group mt="md">
                <Button size="lg" rightSection={<IconArrowRight size={20} />}>
                  Подключиться сейчас
                </Button>
                <Button size="lg" variant="light">
                  Смотреть демо
                </Button>
              </Group>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 5 }}>
            <Center>
              <RingProgress
                size={220}
                thickness={18}
                sections={[{ value: 98.7, color: 'violet' }]}
                label={
                  <Stack align="center" gap={2}>
                    <Text ta="center" size="xl" fw={700}>98.7%</Text>
                    <Text ta="center" size="xs" c="dimmed">Аптайм</Text>
                  </Stack>
                }
              />
            </Center>
          </Grid.Col>
        </Grid>

        <Divider />

        {/* Stats */}
        <Stack gap="lg">
          <Title order={2}>В реальном времени</Title>
          <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </SimpleGrid>
        </Stack>

        <Divider />

        {/* Pricing Plans */}
        <Stack gap="lg">
          <Group justify="space-between" align="flex-end">
            <div>
              <Title order={2}>Выберите тариф</Title>
              <Text c="dimmed">Простые и прозрачные условия</Text>
            </div>
            <Badge variant="outline" size="lg">30 дней гарантия возврата</Badge>
          </Group>

          <Grid gutter="xl">
            {plans.map((plan, index) => (
              <Grid.Col key={index} span={{ base: 12, md: 4 }}>
                <PlanCard {...plan} />
              </Grid.Col>
            ))}
          </Grid>
        </Stack>

        <Divider />

        {/* Nodes Activity */}
        <Stack gap="lg">
          <Title order={2}>Загрузка серверов</Title>
          <Text c="dimmed" mb="md">Реальная загрузка наших нод в данный момент</Text>

          <Grid gutter="lg">
            {activity.map((node, index) => (
              <Grid.Col key={index} span={{ base: 12, md: 4 }}>
                <NodeLoad {...node} />
              </Grid.Col>
            ))}
          </Grid>
        </Stack>

        <Divider />

        {/* Footer */}
        <Card withBorder radius="lg" padding="xl">
          <Group justify="space-between" wrap="wrap" gap="md">
            <Group gap="md">
              <Avatar radius="xl" color="violet" size="lg">VPN</Avatar>
              <Stack gap={2}>
                <Text fw={600}>Intelligent VPN</Text>
                <Text size="sm" c="dimmed">Следующее поколение приватности</Text>
              </Stack>
            </Group>

            <Text size="sm" c="dimmed">
              © 2026 Intelligent VPN Project
            </Text>
          </Group>
        </Card>
      </Stack>
    </Container>
  );
}