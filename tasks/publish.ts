// Publishes every package here whose version isn't on npm yet, then tags it
// `<name>@<version>` and makes a GitHub release from its CHANGELOG.md entry.
// The Publish workflow runs it on each push that changes a package.json.
//
//   node tasks/publish.ts
//   node tasks/publish.ts --dry-run   # list what it would publish
//
// Versions come from the monorepo this repository mirrors, whose Changesets
// version PR bumps them, so a push here publishes what that release bumped.
import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import nodePath from 'node:path'
import { parseArgs } from 'node:util'

const ROOT = nodePath.resolve(import.meta.dirname, '..')

const REGISTRY = 'https://registry.npmjs.org'

type WorkspacePackage = {
  name: string
  version: string
  path: string
  private?: boolean
}

void main()

async function main() {
  const { values } = parseArgs({
    options: { 'dry-run': { type: 'boolean', default: false } },
  })

  const packages = JSON.parse(
    run('pnpm', ['ls', '--recursive', '--json', '--depth=-1'], {
      capture: true,
    })
  ) as Array<WorkspacePackage>

  const publishable = packages.filter((pkg) => {
    return !pkg.private && pkg.path !== ROOT
  })

  const unpublished: Array<WorkspacePackage> = []

  for (const pkg of publishable) {
    if (!(await isPublished(pkg))) {
      unpublished.push(pkg)
    }
  }

  if (unpublished.length === 0) {
    console.log('Every package version is already on npm.')

    return
  }

  for (const pkg of unpublished) {
    const tag = `${pkg.name}@${pkg.version}`

    if (values['dry-run']) {
      console.log(`Would publish ${tag}`)

      continue
    }

    // provenance comes with trusted publishing from a public repository
    run('pnpm', ['publish', '--access', 'public', '--no-git-checks'], {
      cwd: pkg.path,
    })

    run('git', ['tag', tag])

    run('git', ['push', 'origin', `refs/tags/${tag}`])

    const notes = nodePath.join(ROOT, `.release-notes-${pkg.version}.md`)

    fs.writeFileSync(notes, changelogEntry(pkg))

    try {
      run('gh', [
        'release',
        'create',
        tag,
        '--title',
        tag,
        '--notes-file',
        notes,
        '--verify-tag',
      ])
    } finally {
      fs.rmSync(notes, { force: true })
    }
  }
}

async function isPublished(pkg: WorkspacePackage) {
  const response = await fetch(
    `${REGISTRY}/${pkg.name.replace('/', '%2f')}/${encodeURIComponent(pkg.version)}`
  )

  if (response.status === 200) {
    return true
  }

  if (response.status === 404) {
    return false
  }

  throw new Error(
    `The registry answered ${response.status} for ${pkg.name}@${pkg.version}`
  )
}

// The package's CHANGELOG.md section for its version: from its `## <version>`
// heading to the next `## ` heading.
function changelogEntry(pkg: WorkspacePackage) {
  const file = nodePath.join(pkg.path, 'CHANGELOG.md')

  if (!fs.existsSync(file)) {
    return ''
  }

  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/)

  const start = lines.findIndex((line) => {
    return line.trim() === `## ${pkg.version}`
  })

  if (start === -1) {
    return ''
  }

  const end = lines.findIndex((line, index) => {
    return index > start && line.startsWith('## ')
  })

  return `${lines
    .slice(start + 1, end === -1 ? undefined : end)
    .join('\n')
    .trim()}\n`
}

function run(
  command: string,
  args: Array<string>,
  options: { cwd?: string; capture?: boolean } = {}
) {
  const cwd = options.cwd ?? ROOT

  if (options.capture) {
    return execFileSync(command, args, {
      cwd,
      encoding: 'utf8',
      // pnpm is a .cmd shim on Windows
      shell: process.platform === 'win32',
    })
  }

  console.log(`$ ${[command, ...args].join(' ')}`)

  const { status, error } = spawnSync(command, args, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })

  if (error) {
    throw error
  }

  if (status !== 0) {
    throw new Error(`${[command, ...args].join(' ')} exited with ${status}`)
  }

  return ''
}
