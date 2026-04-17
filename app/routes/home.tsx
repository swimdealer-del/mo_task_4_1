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

import { motion } from 'framer-motion';
import { useState } from 'react';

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
// Motion Variants
// --------------------

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const tiltVariants = {
  hover: { scale: 1.04, transition: { duration: 0.3 } },
};

// Tilt Card Component (интерактивный 3D наклон)
function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    setRotateX((mouseY / rect.height) * -12);
    setRotateY((mouseX / rect.width) * 12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}
      whileHover={tiltVariants.hover}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {children}
    </motion.div>
  );
}

// --------------------
// Internal components (with motion)
// --------------------

function StatCard({ label, value, icon: Icon, color }: {
  label: string;
  value: string;
  icon: any;
  color: string;
}) {
  return (
    <TiltCard>
      <Card withBorder radius="lg" padding="xl" className="h-full">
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
    </TiltCard>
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
    <TiltCard>
      <Card 
        withBorder 
        radius="lg" 
        padding="xl" 
        shadow={popular ? "md" : "sm"}
        className={`relative h-full ${popular ? 'border-violet-500' : ''}`}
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

        <Stack gap="lg" h="100%" justify="space-between">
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
    </TiltCard>
  );
}

function NodeLoad({ name, load, color }: { name: string; load: number; color: string }) {
  return (
    <TiltCard>
      <Card withBorder radius="lg" padding="xl" className="h-full">
        <Stack gap="md">
          <Group justify="space-between">
            <Text fw={500}>{name}</Text>
            <Badge variant="light" color={color as any}>{load}%</Badge>
          </Group>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <Progress 
              value={load} 
              color={color as any} 
              size="lg" 
              radius="xl"
            />
          </motion.div>
        </Stack>
      </Card>
    </TiltCard>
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
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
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
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, ease: 'backOut' }}
                >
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
                </motion.div>
              </Center>
            </Grid.Col>
          </Grid>
        </motion.div>

        <Divider />

        {/* Stats */}
        <Stack gap="lg">
          <Title order={2}>В реальном времени</Title>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
              {stats.map((stat, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <StatCard {...stat} />
                </motion.div>
              ))}
            </SimpleGrid>
          </motion.div>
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

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Grid gutter="xl">
              {plans.map((plan, index) => (
                <Grid.Col key={index} span={{ base: 12, md: 4 }}>
                  <motion.div variants={itemVariants}>
                    <PlanCard {...plan} />
                  </motion.div>
                </Grid.Col>
              ))}
            </Grid>
          </motion.div>
        </Stack>

        <Divider />

        {/* Nodes Activity */}
        <Stack gap="lg">
          <Title order={2}>Загрузка серверов</Title>
          <Text c="dimmed" mb="md">Реальная загрузка наших нод в данный момент</Text>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Grid gutter="lg">
              {activity.map((node, index) => (
                <Grid.Col key={index} span={{ base: 12, md: 4 }}>
                  <motion.div variants={itemVariants}>
                    <NodeLoad {...node} />
                  </motion.div>
                </Grid.Col>
              ))}
            </Grid>
          </motion.div>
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