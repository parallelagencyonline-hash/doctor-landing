import { defineConfig } from 'astro/config';

// Static marketing site for Dr. Juan Luis Lorenzana Rosete.
// Ships zero client-side framework JS; only the Mas Pacientes booking
// widget loads its own embed script.
export default defineConfig({
  site: 'https://drlorenzanarosete.com',
  build: { format: 'directory' },
});
