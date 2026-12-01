import { viteConfig } from '@phuoccss/tooling/vite'
import { defineConfig } from 'vite-plus'

export default defineConfig({
  fmt: viteConfig.format,

  lint: viteConfig.lint,
})
