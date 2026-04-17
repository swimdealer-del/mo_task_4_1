import { type FC } from 'react';
import { NavLink } from 'react-router';
import { Group, Box, Text, Paper } from '@mantine/core';

const NAVBAR_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/products', label: 'Products' },
  { path: '/contacts', label: 'Contacts' },
  { path: '/profile', label: 'Profile' },
];

export const Navbar: FC = () => {
  return (
    <Box pos="absolute" top={0} left={0} w="100%" p="md" style={{ zIndex: 10 }}>
      <Paper shadow="sm" radius="lg" p="sm" withBorder>
        <Group gap="sm">
          {NAVBAR_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              style={({ isActive }) => ({
                textDecoration: 'none',
                padding: '8px 12px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 500,
                color: isActive ? 'white' : '#495057',
                backgroundColor: isActive ? '#228be6' : 'transparent',
                transition: 'all 0.2s ease',
              })}
            >
              <Text component="span">{item.label}</Text>
            </NavLink>
          ))}
        </Group>
      </Paper>
    </Box>
  );
};
