export function getUrlParams() {
  const params = new URLSearchParams(window.location.search)
  return {
    isWallpaperMode: params.get('wallpaper') === 'true',
    sceneId: params.get('scene'),
  }
}
