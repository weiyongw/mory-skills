// node scripts/build-index.mjs
// 生成 index.json：全部技能的名称、版本和每个文件的 SHA-256。改动技能后重新运行。
// 加上 --check 只检查 index.json 是不是最新的，不写文件。
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const skillsDir = path.join(root, 'skills')

function field(header, key) {
  const match = new RegExp(`^\\s*${key}:\\s*(.*)$`, 'm').exec(header)
  if (!match) return ''
  const value = match[1].trim()
  return value.startsWith('"') ? JSON.parse(value) : value
}

function filesOf(dir, base = dir) {
  return readdirSync(dir).sort().flatMap((name) => {
    const full = path.join(dir, name)
    return statSync(full).isDirectory() ? filesOf(full, base) : [path.relative(base, full).split(path.sep).join('/')]
  })
}

const skills = readdirSync(skillsDir).sort().map((folder) => {
  const dir = path.join(skillsDir, folder)
  const text = readFileSync(path.join(dir, 'SKILL.md'), 'utf8').replace(/\r\n/g, '\n')
  const header = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1]
  if (!header) throw new Error(`${folder}/SKILL.md 缺少开头的名称和说明`)
  const name = field(header, 'name')
  if (name !== folder) throw new Error(`${folder}/SKILL.md 的 name 要和文件夹名一致`)
  const version = field(header, 'version')
  if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`${folder}/SKILL.md 的 metadata.version 要写成 1.0.0 这样`)
  return {
    // id 是应用里认这个技能用的，定了就不能改：用户添加和移除了哪些技能是按它记的。
    name, id: field(header, 'id') || `builtin-${folder}`, title: field(header, 'title'), description: field(header, 'description'), version,
    files: filesOf(dir).map((file) => ({
      path: file,
      // 换行统一成 LF 再算，Windows 和别的系统上得到同一个值。
      sha256: createHash('sha256').update(readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n')).digest('hex'),
    })),
  }
})

const next = `${JSON.stringify({ version: 1, skills }, null, 2)}\n`
const file = path.join(root, 'index.json')
if (process.argv.includes('--check')) {
  let current = ''
  try { current = readFileSync(file, 'utf8').replace(/\r\n/g, '\n') } catch { /* 还没有生成过 */ }
  if (current !== next) {
    console.error('index.json 不是最新的，请运行 node scripts/build-index.mjs')
    process.exit(1)
  }
  console.log(`index.json 是最新的，共 ${skills.length} 个技能。`)
} else {
  writeFileSync(file, next)
  console.log(`已生成 index.json，共 ${skills.length} 个技能。`)
}
