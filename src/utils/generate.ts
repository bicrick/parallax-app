export type GenerateResult = {
  status: 'coming_soon'
  prompt: string
}

/**
 * Stub for future AI wallpaper generation.
 * Wire this single function to a backend when ready.
 */
export async function generateWallpaper(
  prompt: string,
  options: { signal?: AbortSignal } = {},
): Promise<GenerateResult> {
  const trimmed = prompt.trim()
  if (!trimmed) {
    throw new Error('Prompt is required')
  }

  await new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(() => resolve(), 1600)
    if (options.signal) {
      options.signal.addEventListener(
        'abort',
        () => {
          window.clearTimeout(timer)
          reject(new DOMException('Aborted', 'AbortError'))
        },
        { once: true },
      )
    }
  })

  return {
    status: 'coming_soon',
    prompt: trimmed,
  }
}
