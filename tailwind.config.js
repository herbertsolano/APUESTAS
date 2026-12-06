import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

/** @type {import('tailwindcss').Config} */
export default {
  content: [join(here, 'app/index.html'), join(here, 'app/src/**/*.{ts,tsx}')],
  theme: { extend: {} },
  plugins: []
};
