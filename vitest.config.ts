/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config'

// getViteConfig habilita la Container API para renderizar componentes .astro en pruebas.
export default getViteConfig({
  test: {
    environment: 'node',
    globals: true,
  },
})
