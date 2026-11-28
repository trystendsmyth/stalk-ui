import { spawn } from 'node:child_process'
import { sep } from 'node:path'

import { watch } from 'chokidar'

// chokidar has no glob support; watch directories and filter by extension instead.
const watchedPaths = [
  'registry',
  'packages/components/src',
  'packages/utils/src',
  'scripts/build-registry.ts',
]

const isIgnored = (path: string, stats?: { isFile: () => boolean }) =>
  stats?.isFile() === true && path.startsWith(`registry${sep}`) && !path.endsWith('.ts')

let timer: NodeJS.Timeout | undefined
let running = false
let queued = false

const build = async () => {
  if (running) {
    queued = true
    return
  }

  running = true

  try {
    await new Promise<void>((resolve, reject) => {
      const child = spawn('pnpm', ['build:registry'], { stdio: 'inherit' })

      child.on('exit', (code) => {
        if (code === 0) {
          resolve()
        } else {
          reject(new Error(`pnpm build:registry exited with ${String(code)}`))
        }
      })
      child.on('error', reject)
    })
  } finally {
    running = false

    if (queued) {
      queued = false
      await build()
    }
  }
}

const schedule = () => {
  if (timer !== undefined) {
    clearTimeout(timer)
  }

  timer = setTimeout(() => {
    void build()
  }, 250)
}

await build()

watch(watchedPaths, { ignoreInitial: true, ignored: isIgnored }).on('all', schedule)

console.log(`Watching registry inputs:\n${watchedPaths.map((path) => `- ${path}`).join('\n')}`)
