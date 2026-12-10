#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import * as esbuild from 'esbuild'

const rootDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
export const distFile = path.join(rootDir, 'dist', 'richclay.min.js')

export function buildVendorBundle() {
  const { outputFiles } = esbuild.buildSync({
    entryPoints: [path.join(rootDir, 'src', 'vendor-bundle.js')],
    bundle: true,
    minify: true,
    loader: { '.css': 'text' },
    format: 'iife',
    globalName: 'richclay',
    banner: { js: '/* richclay self-contained vendor build (bundles Squire + DOMPurify) for hyperclayjs. Generated; do not edit. */' },
    write: false
  })
  return outputFiles[0].text
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  fs.mkdirSync(path.dirname(distFile), { recursive: true })
  fs.writeFileSync(distFile, buildVendorBundle())
  console.log(`✓ Built ${path.relative(rootDir, distFile)}`)
}
