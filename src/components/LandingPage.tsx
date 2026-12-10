import { useCallback, useEffect, useState } from 'react'
import { SCENE_CYCLE_MS, getRandomScene, scenes, type Scene } from '@/data/scenes'
import { Header } from '@/components/site/Header'
import { Hero } from '@/components/site/Hero'
import { Features } from '@/components/site/Features'
import { Gallery } from '@/components/site/Gallery'
import { ApiSection } from '@/components/site/ApiSection'

export function LandingPage({ initialSceneId }: { initialSceneId: string | null }) {
  const [sceneIndex, setSceneIndex] = useState(() => {
    if (initialSceneId) {
      const found = scenes.findIndex((scene) => String(scene.id) === String(initialSceneId))
      if (found >= 0) return found
    }
    const random = getRandomScene()
    return Math.max(
      0,
      scenes.findIndex((scene) => scene.id === random.id),
    )
  })
  const [paused, setPaused] = useState(false)
  const currentScene = scenes[sceneIndex]!

  const cycleScene = useCallback(() => {
    setSceneIndex((prev) => (prev + 1) % scenes.length)
  }, [])

  const selectScene = useCallback((scene: Scene) => {
    const index = scenes.findIndex((item) => item.id === scene.id)
    if (index >= 0) {
      setSceneIndex(index)
      setPaused(true)
      document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(cycleScene, SCENE_CYCLE_MS)
    return () => window.clearInterval(timer)
  }, [cycleScene, paused])

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Header />
      <main>
        <Hero
          scene={currentScene}
          onCycleScene={() => {
            setPaused(true)
            cycleScene()
          }}
        />
        <Features />
        <Gallery activeSceneId={currentScene.id} onSelectScene={selectScene} />
        <ApiSection />
      </main>

      <footer className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-6 py-10 text-body-sm text-muted-foreground sm:px-8">
        <p>Parallax — liquid glass into looping pixel worlds.</p>
        <a
          href={`?wallpaper=true&scene=${encodeURIComponent(currentScene.id)}`}
          className="font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground"
        >
          Open current scene as wallpaper
        </a>
      </footer>
    </div>
  )
}
