// routes/products.tsx
import {
  Container,
  Title,
  Text,
  Stack,
  Grid,
  Card,
  Badge,
  Button,
  Group,
  Divider,
  Select,
  Slider,
  Checkbox,
  SimpleGrid,
  Tabs,
} from '@mantine/core';

// --------------------
// Mock data
// --------------------

const products = [
  {
    name: 'Starter VPN',
    price: 5,
    speed: '100 Mbps',
    devices: 1,
    region: 'EU',
    popular: false,
  },
  {
    name: 'Pro VPN',
    price: 12,
    speed: '500 Mbps',
    devices: 5,
    region: 'Global',
    popular: true,
  },
  {
    name: 'Ultra VPN',
    price: 25,
    speed: '1 Gbps',
    devices: 10,
    region: 'Global+',
    popular: false,
  },
];

// --------------------
// Internal components
// --------------------

function ProductCard({
  name,
  price,
  speed,
  devices,
  region,
  popular,
}: {
  name: string;
  price: number;
  speed: string;
  devices: number;
  region: string;
  popular: boolean;
}) {
  return (
    <Card withBorder radius="md" padding="lg" shadow="sm">
      <Stack>
        <Group justify="space-between">
          <Text fw={600}>{name}</Text>
          {popular && <Badge color="blue">Popular</Badge>}
        </Group>

        <Text size="sm" c="dimmed">
          Region: {region}
        </Text>

        <Stack gap={4}>
          <Text size="sm">Speed: {speed}</Text>
          <Text size="sm">Devices: {devices}</Text>
        </Stack>

        <Divider />

        <Group justify="space-between">
          <Title order={3}>${price}</Title>
          <Button>Buy</Button>
        </Group>
      </Stack>
    </Card>
  );
}

function Filters() {
  return (
    <Card withBorder radius="md" padding="lg">
      <Stack>
        <Title order={4}>Filters</Title>

        <Select label="Region" placeholder="Select region" data={['EU', 'US', 'Asia', 'Global']} />

        <Stack gap={6}>
          <Text size="sm">Max price</Text>
          <Slider defaultValue={20} min={1} max={50} />
        </Stack>

        <Checkbox label="Only popular" />
      </Stack>
    </Card>
  );
}

// --------------------
// Page
// --------------------

export default function ProductsPage() {
  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        {/* Header */}
        <Stack>
          <Title order={1}>Products</Title>
          <Text c="dimmed">Выберите тариф VPN, который подходит под ваши задачи.</Text>
        </Stack>

        <Divider />

        {/* Tabs (future scaling) */}
        <Tabs defaultValue="vpn">
          <Tabs.List>
            <Tabs.Tab value="vpn">VPN Plans</Tabs.Tab>
            <Tabs.Tab value="enterprise">Enterprise</Tabs.Tab>
            <Tabs.Tab value="addons">Add-ons</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="vpn" pt="lg">
            <Grid>
              {/* Filters */}
              <Grid.Col span={{ base: 12, md: 3 }}>
                <Filters />
              </Grid.Col>

              {/* Products */}
              <Grid.Col span={{ base: 12, md: 9 }}>
                <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
                  {products.map((p) => (
                    <ProductCard key={p.name} {...p} />
                  ))}
                </SimpleGrid>
              </Grid.Col>
            </Grid>
          </Tabs.Panel>

          <Tabs.Panel value="enterprise" pt="lg">
            <Card withBorder padding="xl">
              <Stack>
                <Title order={3}>Enterprise Solutions</Title>
                <Text c="dimmed">Индивидуальные решения для бизнеса с выделенными нодами.</Text>
                <Button>Contact Sales</Button>
              </Stack>
            </Card>
          </Tabs.Panel>

          <Tabs.Panel value="addons" pt="lg">
            <Card withBorder padding="xl">
              <Text>Дополнительные функции (скоро)</Text>
            </Card>
          </Tabs.Panel>
        </Tabs>

        {/* Footer */}
        <Card withBorder radius="md" padding="lg">
          <Group justify="space-between">
            <Text size="sm" c="dimmed">
              © 2026 VPN Service
            </Text>
            <Badge variant="outline">Secure Payments</Badge>
          </Group>
        </Card>
      </Stack>
    </Container>
  );
}
