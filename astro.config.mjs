import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://poppyhostel.com',
  redirects: { '/tipsy-tubing': '/events/tipsy-tubing/' },
  // AVIF's default effort takes about seven times longer to build for a few percent smaller photos.
  image: { service: { entrypoint: 'astro/assets/services/sharp', config: { avif: { effort: 2 } } } },
})
