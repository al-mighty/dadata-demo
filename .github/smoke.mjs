import assert from 'node:assert/strict'

async function page(path, marker) {
  const res = await fetch(new URL(path, 'https://cheslav.space'), {signal: AbortSignal.timeout(15000)})
  assert.equal(res.status, 200, path)
  const text = await res.text()
  assert(text.length && text.includes(marker), path)
  console.log('OK', path)
  return text
}

const html = await page('/dadata', 'DaData Demo')
assert(!html.includes('ключ не задан'))
const scripts = [...html.matchAll(/src="(\/dadata\/_next\/[^"]+\.js)"/g)]
assert(scripts.length > 0)
await Promise.all(scripts.map(([,path]) => page(path, '')))
