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

/** Prefer a mid/foreground layer so static gallery thumbs aren't empty sky plates. */
export function getSceneThumbnail(scene: Scene): string {
  const layers = scene.layers
  const index =
    layers.length >= 3 ? Math.floor(layers.length * 0.6) : Math.max(0, layers.length - 1)
  return buildLayerPath(scene, layers[index]!)
}
