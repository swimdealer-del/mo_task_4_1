import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('about', 'routes/about.tsx'),
  route('products', 'routes/products.tsx'),
  route('contacts', 'routes/contacts.tsx'),
  route('profile', 'routes/profile.tsx'),
] satisfies RouteConfig;
