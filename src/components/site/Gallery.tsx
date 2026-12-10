import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { scenes, type Scene, type SceneCategory } from '@/data/scenes'
import { getSceneThumbnail } from '@/utils/parallax'

const TABS = [
  { value: 'all', label: 'All' },
  { value: 'nature', label: 'Nature' },
  { value: 'ocean', label: 'Ocean' },
  { value: 'desert', label: 'Desert' },
  { value: 'summer', label: 'Summer' },
]

type GalleryProps = {
  activeSceneId: string
  onSelectScene: (scene: Scene) => void
}

export function Gallery({ activeSceneId, onSelectScene }: GalleryProps) {
  const [category, setCategory] = useState('all')

  const visible = useMemo(() => {
    if (category === 'all') return scenes
    return scenes.filter((scene) => scene.category === (category as SceneCategory))
  }, [category])

  return (
    <section id="gallery" className="mx-auto max-w-[1320px] px-6 pt-24 pb-28 sm:px-8 md:pb-36">
      <div className="mx-auto max-w-[34rem] text-center">
        <h2 className="font-display text-[32px] leading-[1.06] tracking-[-0.01em] text-balance text-foreground sm:text-[48px]">
          Gallery
        </h2>
        <p className="mt-4 text-lead text-pretty text-muted-foreground">
          Preview scenes through frosted glass. Choose one to open it in the portal above.
        </p>
      </div>

      <div className="mt-10 flex justify-center">
        <GlassTabs
          aria-label="Scene categories"
          value={category}
          onValueChange={setCategory}
          options={TABS}
          size="md"
        />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((scene) => {
          const selected = scene.id === activeSceneId
          return (
            <div
              key={scene.id}
              className="relative overflow-hidden rounded-[24px] bg-stage"
            >
              <div className="relative aspect-[16/10] w-full">
                <img
                  src={getSceneThumbnail(scene)}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                  style={{ imageRendering: 'pixelated' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute inset-0 flex items-end p-4">
                <GlassCard className="w-full rounded-2xl p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-ui font-semibold text-foreground">{scene.name}</p>
                      <p className="mt-0.5 text-caption text-muted-foreground">
                        {scene.layers.length} layers · {scene.category}
                      </p>
                    </div>
                    <GlassButton
                      size="sm"
                      material={selected ? 'tinted' : 'clear'}
                      className={selected ? 'bg-neutral-900 text-white' : undefined}
                      onClick={() => onSelectScene(scene)}
                    >
                      {selected ? 'Live' : 'View'}
                    </GlassButton>
                  </div>
                </GlassCard>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
