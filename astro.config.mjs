import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://poppyhostel.nomadsoft.us',
  redirects: { '/tipsy-tubing': '/events/tipsy-tubing/' },
})
