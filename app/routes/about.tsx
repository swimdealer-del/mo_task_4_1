// routes/about.tsx
import {
  Container,
  Title,
  Text,
  Card,
  Group,
  Stack,
  Avatar,
  Badge,
  Grid,
  ThemeIcon,
  Button,
  Divider,
  Box,
  Center,
} from '@mantine/core';
import {
  IconCode,
  IconCloud,
  IconShieldCheck,
  IconRocket,
  IconUsers,
  IconArrowRight,
} from '@tabler/icons-react';

// --- Моковые данные ---
const features = [
  {
    icon: IconShieldCheck,
    title: 'Высокая безопасность',
    description: 'Военное шифрование, защита от утечек и полная анонимность.',
    color: 'teal',
  },
  {
    icon: IconCloud,
    title: 'Глобальная инфраструктура',
    description: 'Сеть серверов в 45+ странах с автоматическим выбором лучшего узла.',
    color: 'blue',
  },
  {
    icon: IconRocket,
    title: 'Максимальная скорость',
    description: 'Оптимизированные маршруты и протоколы следующего поколения.',
    color: 'violet',
  },
  {
    icon: IconCode,
    title: 'Современные технологии',
    description: 'React, TypeScript, Web3 и распределённая архитектура.',
    color: 'orange',
  },
];

const team = [
  { name: 'Alex Dev', role: 'Frontend Lead', color: 'blue' },
  { name: 'Maria Ops', role: 'DevOps Engineer', color: 'teal' },
  { name: 'John Chain', role: 'Blockchain Architect', color: 'violet' },
];

// --- Внутренние компоненты ---

function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
}: {
  icon: any;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <Card shadow="sm" padding="xl" radius="lg" withBorder className="h-full transition-transform hover:-translate-y-1">
      <Stack gap="md">
        <ThemeIcon size={56} radius="md" variant="light" color={color as any}>
          <Icon size={28} stroke={1.8} />
        </ThemeIcon>

        <Title order={3} size="h4">
          {title}
        </Title>

        <Text size="sm" c="dimmed" style={{ lineHeight: 1.6 }}>
          {description}
        </Text>
      </Stack>
    </Card>
  );
}

function TeamCard({ name, role, color }: { name: string; role: string; color: string }) {
  return (
    <Card shadow="sm" padding="lg" radius="lg" withBorder className="text-center transition-transform hover:-translate-y-1">
      <Stack align="center" gap="sm">
        <Avatar radius="xl" size={90} color={color as any}>
          {name.split(' ').map((n) => n[0]).join('')}
        </Avatar>

        <div>
          <Text fw={600} size="lg">
            {name}
          </Text>
          <Badge variant="light" color={color as any} size="sm" mt={4}>
            {role}
          </Badge>
        </div>
      </Stack>
    </Card>
  );
}

// --- Основная страница ---

export default function AboutPage() {
  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        {/* Hero Section */}
        <Box ta="center" py="xl">
          <Title order={1} size={48} fw={800} ta="center">
            О проекте
          </Title>
          <Text c="dimmed" size="xl" mt="md" maw={700} mx="auto" ta="center">
            Мы создаём быстрый, безопасный и умный VPN-сервис нового поколения с использованием
            современных веб-технологий и элементов Web3.
          </Text>

          <Group justify="center" mt="xl">
            <Button size="lg" rightSection={<IconArrowRight size={20} />}>
              Начать работу
            </Button>
            <Button size="lg" variant="light">
              Узнать больше
            </Button>
          </Group>
        </Box>

        <Divider />

        {/* Features Section */}
        <Stack gap="lg">
          <Group justify="space-between" align="flex-end">
            <div>
              <Title order={2}>Наши преимущества</Title>
              <Text c="dimmed">Почему пользователи выбирают именно нас</Text>
            </div>
            <Badge variant="outline" size="lg" radius="xl">
              4 ключевые особенности
            </Badge>
          </Group>

          <Grid gutter="lg">
            {features.map((feature, index) => (
              <Grid.Col key={index} span={{ base: 12, sm: 6, lg: 3 }}>
                <FeatureCard {...feature} />
              </Grid.Col>
            ))}
          </Grid>
        </Stack>

        <Divider />

        {/* Team Section */}
        <Stack gap="lg">
          <Group justify="space-between" align="flex-end">
            <div>
              <Title order={2}>Наша команда</Title>
              <Text c="dimmed">Люди, которые делают этот проект реальностью</Text>
            </div>
            <ThemeIcon variant="light" size="lg" radius="xl">
              <IconUsers size={22} />
            </ThemeIcon>
          </Group>

          <Grid gutter="lg">
            {team.map((member, index) => (
              <Grid.Col key={index} span={{ base: 12, sm: 4 }}>
                <TeamCard {...member} />
              </Grid.Col>
            ))}
          </Grid>
        </Stack>

        <Divider />

        {/* Footer Block */}
        <Card withBorder radius="lg" padding="xl" bg="var(--mantine-color-body)">
          <Group justify="space-between" wrap="wrap" gap="md">
            <Text size="sm" c="dimmed">
              © 2026 Intelligent VPN Project. Все права защищены.
            </Text>

            <Group gap="xs">
              <Button variant="subtle" size="xs" color="gray">
                Политика конфиденциальности
              </Button>
              <Button variant="subtle" size="xs" color="gray">
                Условия использования
              </Button>
            </Group>
          </Group>
        </Card>
      </Stack>
    </Container>
  );
}