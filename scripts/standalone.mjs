import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'

const outputPath = process.argv[2] ?? 'NovaSkill.html'
const template = await readFile('index.html', 'utf8')
const entry = '<script type="module" src="/src/main.tsx"></script>'

const { output } = await build({
  build: {
    write: false,
    modulePreload: false,
    cssCodeSplit: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})

const script = output.find(file => file.type === 'chunk' && file.isEntry)
const styles = output.find(file => file.fileName.endsWith('.css'))

if (!script || !styles || !template.includes(entry)) {
  throw new Error('Проверьте точку входа, скрипт и стили автономной сборки')
}

const inlinePage = template.replace(entry, () => [
  `<style>${styles.source}</style>`,
  `<script type="module">${script.code.replaceAll('</script', '<\\/script')}</script>`,
].join('\n'))

await writeFile(outputPath, inlinePage)
console.log(`Готово: ${outputPath}`)
