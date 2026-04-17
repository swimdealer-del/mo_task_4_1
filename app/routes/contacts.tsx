// routes/contacts.tsx
import {
  Container,
  Title,
  Text,
  Stack,
  Grid,
  Card,
  TextInput,
  Textarea,
  Button,
  Group,
  Divider,
  Badge,
  Accordion,
  ThemeIcon,
  SimpleGrid,
  Avatar,
  Box,
  Center,
} from '@mantine/core';
import {
  IconMail,
  IconBrandTelegram,
  IconClock,
  IconSend,
  IconHeadset,
  IconShieldCheck,
  IconUsers,
} from '@tabler/icons-react';

// --------------------
// Mock data
// --------------------

const contacts = [
  {
    icon: IconMail,
    label: 'Email поддержки',
    value: 'support@vpn-service.com',
    color: 'blue',
  },
  {
    icon: IconBrandTelegram,
    label: 'Telegram',
    value: '@vpn_support',
    color: 'teal',
  },
  {
    icon: IconClock,
    label: 'Время ответа',
    value: 'Менее 10 минут',
    color: 'violet',
  },
];

const faq = [
  {
    q: 'Как подключить VPN?',
    a: 'Установите клиент, выберите ближайшую ноду и нажмите кнопку Connect. Всё просто!',
  },
  {
    q: 'Есть ли логирование?',
    a: 'Нет. Мы не храним логи, IP-адреса и историю активности пользователей.',
  },
  {
    q: 'Можно ли использовать на нескольких устройствах?',
    a: 'Да. Количество одновременных подключений зависит от выбранного тарифа.',
  },
  {
    q: 'Поддерживаете ли вы Web3-кошельки?',
    a: 'Да, мы интегрируем оплату через криптовалюту и Web3-авторизацию.',
  },
];

// --------------------
// Internal components
// --------------------

function ContactInfoCard({ icon: Icon, label, value, color }: {
  icon: any;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <Card withBorder radius="lg" padding="xl" className="transition-transform hover:-translate-y-1 h-full">
      <Stack align="center" gap="md">
        <ThemeIcon size={64} radius="md" variant="light" color={color as any}>
          <Icon size={32} stroke={1.6} />
        </ThemeIcon>
        <Stack align="center" gap={4}>
          <Text size="sm" c="dimmed" ta="center">
            {label}
          </Text>
          <Text fw={600} size="lg" ta="center">
            {value}
          </Text>
        </Stack>
      </Stack>
    </Card>
  );
}

function ContactForm() {
  return (
    <Card withBorder radius="lg" padding="xl" shadow="sm">
      <Stack gap="lg">
        <div>
          <Title order={3} mb={6}>Напишите нам</Title>
          <Text c="dimmed" size="sm">
            Мы ответим вам в течение 10 минут
          </Text>
        </div>

        <TextInput
          label="Ваш email"
          placeholder="you@example.com"
          leftSection={<IconMail size={18} />}
        />
        <TextInput
          label="Тема сообщения"
          placeholder="Вопрос по подключению / тарифу / техподдержке"
        />
        <Textarea
          label="Сообщение"
          placeholder="Опишите вашу проблему или вопрос максимально подробно..."
          minRows={6}
        />

        <Button fullWidth size="lg" leftSection={<IconSend size={20} />}>
          Отправить сообщение
        </Button>
      </Stack>
    </Card>
  );
}

// --------------------
// Main Page
// --------------------

export default function ContactsPage() {
  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        {/* Header */}
        <Box ta="center" py="md">
          <Title order={1} size={42} fw={800}>
            Свяжитесь с нами
          </Title>
          <Text c="dimmed" size="xl" mt="md" maw={680} mx="auto">
            Мы всегда на связи и готовы помочь. Среднее время ответа — менее 10 минут.
          </Text>
        </Box>

        <Divider />

        {/* Contact Info */}
        <Stack gap="lg">
          <Title order={2}>Наши контакты</Title>
          <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
            {contacts.map((contact, index) => (
              <ContactInfoCard key={index} {...contact} />
            ))}
          </SimpleGrid>
        </Stack>

        <Divider />

        {/* Form + Side Info */}
        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, md: 7 }}>
            <ContactForm />
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 5 }}>
            <Card withBorder radius="lg" padding="xl" h="100%">
              <Stack gap="xl" justify="space-between" h="100%">
                <div>
                  <Title order={4} mb="md">Почему стоит написать именно нам?</Title>
                  <Stack gap="md">
                    <Group gap="xs">
                      <ThemeIcon color="green" variant="light">
                        <IconHeadset size={20} />
                      </ThemeIcon>
                      <Text>Поддержка 24/7</Text>
                    </Group>
                    <Group gap="xs">
                      <ThemeIcon color="teal" variant="light">
                        <IconShieldCheck size={20} />
                      </ThemeIcon>
                      <Text>Максимальная конфиденциальность</Text>
                    </Group>
                    <Group gap="xs">
                      <ThemeIcon color="blue" variant="light">
                        <IconUsers size={20} />
                      </ThemeIcon>
                      <Text>Живые люди, а не боты</Text>
                    </Group>
                  </Stack>
                </div>

                <div>
                  <Divider mb="md" />
                  <Group>
                    <Avatar radius="xl" size="lg" color="blue">
                      ST
                    </Avatar>
                    <Stack gap={2}>
                      <Text fw={600}>Support Team</Text>
                      <Badge color="green" variant="light" radius="xl">
                        Сейчас онлайн
                      </Badge>
                    </Stack>
                  </Group>
                </div>
              </Stack>
            </Card>
          </Grid.Col>
        </Grid>

        <Divider />

        {/* FAQ Section */}
        <Stack gap="lg">
          <Title order={2}>Часто задаваемые вопросы</Title>
          <Accordion variant="separated" radius="lg" defaultValue={faq[0].q}>
            {faq.map((item, index) => (
              <Accordion.Item key={index} value={item.q}>
                <Accordion.Control>
                  <Text fw={500}>{item.q}</Text>
                </Accordion.Control>
                <Accordion.Panel>
                  <Text size="sm" c="dimmed" style={{ lineHeight: 1.7 }}>
                    {item.a}
                  </Text>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        </Stack>

        {/* Footer */}
        <Card withBorder radius="lg" padding="lg">
          <Group justify="space-between" wrap="wrap" gap="md">
            <Text size="sm" c="dimmed">
              © 2026 VPN Service • Все права защищены
            </Text>
            <Group gap="sm">
              <Badge variant="outline" radius="xl">Статус сервиса</Badge>
              <Badge variant="outline" radius="xl">Документация</Badge>
            </Group>
          </Group>
        </Card>
      </Stack>
    </Container>
  );
}