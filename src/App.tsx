import { useEffect } from 'react'
import { LandingPage } from '@/components/LandingPage'
import { WallpaperViewer } from '@/components/WallpaperViewer'
import { getUrlParams } from '@/utils/urlParams'

export default function App() {
  const { isWallpaperMode, sceneId } = getUrlParams()

  useEffect(() => {
    document.documentElement.classList.toggle('wallpaper-mode', isWallpaperMode)
    return () => {
      document.documentElement.classList.remove('wallpaper-mode')
    }
  }, [isWallpaperMode])

  if (isWallpaperMode) {
    return <WallpaperViewer sceneId={sceneId} />
  }

  return <LandingPage initialSceneId={sceneId} />
}
