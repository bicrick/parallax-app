import type { Scene } from '@/data/scenes'

export function buildLayerPath(scene: Scene, layerNumber: number): string {
  const prefix = scene.prefix || ''
  const filename = prefix ? `${prefix}${layerNumber}.png` : `${layerNumber}.png`
  const encodedFolder = encodeURIComponent(scene.folder)
  return `${import.meta.env.BASE_URL}images/${encodedFolder}/${filename}`
}

export function getLayerPaths(scene: Scene): string[] {
  return scene.layers.map((layer) => buildLayerPath(scene, layer))
}

export function getAnimationStyle(index: number): { animationDuration: string } {
  const base = 150
  const decrement = 12
  const duration = Math.max(45, base - index * decrement)
  return { animationDuration: `${duration}s` }
}

export function getSceneThumbnail(scene: Scene): string {
  return buildLayerPath(scene, scene.layers[0]!)
}
