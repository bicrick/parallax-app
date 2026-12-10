import { useMemo } from 'react'
import { getRandomScene, getSceneById } from '@/data/scenes'
import { ParallaxScene } from '@/components/ParallaxScene'

export function WallpaperViewer({ sceneId }: { sceneId: string | null }) {
  const scene = useMemo(() => getSceneById(sceneId) ?? getRandomScene(), [sceneId])

  return (
    <div className="fixed inset-0 overflow-hidden" aria-label={`Wallpaper: ${scene.name}`}>
      <ParallaxScene scene={scene} />
    </div>
  )
}
