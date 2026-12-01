import { fileURLToPath } from 'node:url'
import { createEslintConfig } from '@phuoccss/tooling/eslint'
import { defineConfig, includeIgnoreFile } from 'eslint/config'

import viteConfig from './vite.config.ts'

export default defineConfig(
  includeIgnoreFile(fileURLToPath(new URL('.gitignore', import.meta.url))),

  ...createEslintConfig(viteConfig.lint!, import.meta.dirname)
)
