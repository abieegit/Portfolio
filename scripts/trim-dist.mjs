import { existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const unused = [
  'projects/codeatlas-hero.mp4',
  'projects/tripbuddy-home.jpg',
  'projects/codeatlas-logo.jpg',
  'projects/ecommerce-hero.png',
  'projects/Sysinfo.png',
  'projects/CodeAlpha_Ecommerce.png',
  'projects/Tourguide-Flutter.png',
  'projects/Tourguide-MERN.png',
  'projects/AI-Image-Classifier-STL10.png',
  'projects/CodeAtlas.png',
  'projects/classifier-matrix.png',
  'projects/classifier-metrics.png',
  'projects/classifier-samples.png',
  'icons.svg',
]

for (const file of unused) {
  const path = join('dist', file)
  if (existsSync(path)) rmSync(path)
}
