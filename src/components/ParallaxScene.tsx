import { useMemo } from 'react'
import type { Scene } from '@/data/scenes'
import { getAnimationStyle, getLayerPaths } from '@/utils/parallax'
import { cn } from '@/lib/utils'

type ParallaxSceneProps = {
  scene: Scene
  className?: string
}

export function ParallaxScene({ scene, className }: ParallaxSceneProps) {
  const layers = useMemo(() => getLayerPaths(scene), [scene])

  return (
    <div className={cn('absolute inset-0 overflow-hidden bg-[#7eb6d9]', className)}>
      {layers.map((path, index) => (
        <div
          key={`${scene.id}-${index}`}
          className="absolute top-0 left-0 h-full w-[200%]"
          style={{
            zIndex: index + 1,
            backgroundImage: `url("${path}")`,
            backgroundRepeat: 'repeat-x',
            backgroundPosition: '0 bottom',
            backgroundSize: 'auto 100%',
            imageRendering: 'pixelated',
            animationName: 'slideBackground',
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            ...getAnimationStyle(index),
          }}
        />
      ))}
    </div>
  )
}
