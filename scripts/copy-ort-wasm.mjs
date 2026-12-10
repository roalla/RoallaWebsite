#!/usr/bin/env node
/**
 * Copies the ONNX Runtime WebAssembly files used by the on-device voice fallback
 * into public/ort/. Serving them from our own origin keeps the Content Security
 * Policy strict (no CDN script or WASM hosts) and keeps the speech feature free of
 * third-party runtime dependencies. Output is generated, so public/ort is git-ignored.
 */
import { copyFile, mkdir, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const target = path.join(root, 'public', 'ort')
const sourceDirs = [
  path.join(root, 'node_modules', '@huggingface', 'transformers', 'dist'),
  path.join(root, 'node_modules', 'onnxruntime-web', 'dist'),
]
// ONNX Runtime picks one of several builds (plain, jsep, asyncify, jspi) at runtime, so copy all of them.
const pattern = /^ort-wasm-simd-threaded(\.[a-z]+)?\.(mjs|wasm)$/

const exists = async (file) => {
  try {
    return (await stat(file)).isFile()
  } catch {
    return false
  }
}

await mkdir(target, { recursive: true })

const copied = new Set()
for (const dir of sourceDirs) {
  const names = await readdir(dir).catch(() => [])
  for (const name of names) {
    if (!pattern.test(name) || copied.has(name)) continue
    const source = path.join(dir, name)
    if (!(await exists(source))) continue
    await copyFile(source, path.join(target, name))
    copied.add(name)
  }
}

if (copied.size === 0) {
  console.warn('[copy-ort-wasm] No ONNX Runtime files found; on-device voice will be unavailable.')
} else {
  console.log(`[copy-ort-wasm] Copied ${copied.size} file(s) to public/ort.`)
}
