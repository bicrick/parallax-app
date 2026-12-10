import { useEffect, useState, type CSSProperties } from 'react'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { GlassActionButton, GlassCard, GlassButton } from '@/components/liquid-glass'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { ParallaxScene } from '@/components/ParallaxScene'
import type { Scene } from '@/data/scenes'
import { generateWallpaper } from '@/utils/generate'

const at = (d: number, rise?: string) =>
  ({ '--d': `${d}s`, ...(rise ? { '--rise': rise } : {}) }) as CSSProperties

const GHOST_PROMPTS = [
  'A serene mountain landscape at sunset',
  'Mystical forest with glowing fireflies',
  'Underwater coral reef with tropical fish',
  'Desert oasis with palm trees and camels',
  'Northern lights over snowy mountains',
]

type HeroProps = {
  scene: Scene
  onCycleScene: () => void
}

export function Hero({ scene, onCycleScene }: HeroProps) {
  const [prompt, setPrompt] = useState('')
  const [ghost, setGhost] = useState('')
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    if (prompt.length > 0) {
      setGhost('')
      return
    }

    let textIndex = 0
    let charIndex = 0
    let deleting = false
    let timeoutId = 0

    const tick = () => {
      const current = GHOST_PROMPTS[textIndex]!
      if (!deleting) {
        charIndex += 1
        setGhost(current.slice(0, charIndex))
        if (charIndex >= current.length) {
          deleting = true
          timeoutId = window.setTimeout(tick, 1800)
          return
        }
        timeoutId = window.setTimeout(tick, 28)
      } else {
        charIndex -= 1
        setGhost(current.slice(0, charIndex))
        if (charIndex <= 0) {
          deleting = false
          textIndex = (textIndex + 1) % GHOST_PROMPTS.length
          timeoutId = window.setTimeout(tick, 280)
          return
        }
        timeoutId = window.setTimeout(tick, 16)
      }
    }

    timeoutId = window.setTimeout(tick, 900)
    return () => window.clearTimeout(timeoutId)
  }, [prompt])

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1320px] bg-background">
        <div className="relative flex min-h-[max(560px,calc(100svh-4rem))] flex-col items-center justify-center px-4 pt-14 pb-12 text-center sm:px-5 sm:pt-16 sm:pb-16">
          <h1 className="font-display text-[40px] leading-[1.0] tracking-[-0.015em] text-balance text-foreground sm:text-[clamp(42px,6.4vw,84px)]">
            <span className="enter -m-6 block p-6" style={at(0.35)}>
              Generate your perfect wallpaper
            </span>
          </h1>

          <p
            className="enter mt-4 max-w-[42ch] text-lead leading-relaxed text-balance text-muted-foreground sm:text-[19px]"
            style={at(0.6, '12px')}
          >
            Type a prompt. Look through liquid glass into a looping, layered pixel-art parallax world.
          </p>

          <div className="enter relative mt-10 w-full max-w-[920px]" style={at(0.75, '12px')} id="generate">
            <div className="relative overflow-hidden rounded-[28px] bg-stage">
              <div className="relative isolate aspect-[16/10] w-full sm:aspect-[16/9]">
                <ParallaxScene scene={scene} />
              </div>

              <div className="absolute inset-x-0 bottom-0 z-10 p-3 sm:p-6">
                <div className="mx-auto w-full max-w-[640px]">
                  <GlassCard live className="rounded-[22px] p-3 text-left sm:p-3.5">
                    <Field name="prompt" className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-2">
                      <div className="min-w-0 flex-1">
                        <FieldLabel className="mb-1.5 block text-caption font-medium text-muted-foreground">
                          Prompt
                        </FieldLabel>
                        <div className="relative">
                          <GlassInput
                            aria-label="Describe your wallpaper"
                            size="lg"
                            className="w-full"
                            value={prompt}
                            onValueChange={(value) => {
                              setPrompt(value)
                              setNotice(null)
                            }}
                            placeholder=" "
                          />
                          {prompt.length === 0 && (
                            <div
                              aria-hidden
                              className="pointer-events-none absolute inset-y-0 left-4 right-12 flex items-center truncate text-[16px] text-muted-foreground/70"
                            >
                              {ghost}
                            </div>
                          )}
                        </div>
                      </div>

                      <GlassActionButton
                        material="tinted"
                        size="lg"
                        className="bg-neutral-900 text-white"
                        pendingLabel="Generating"
                        successLabel="Queued"
                        errorLabel="Try again"
                        resetAfter={3200}
                        onAction={async () => {
                          if (!prompt.trim()) {
                            throw new Error('Prompt required')
                          }
                          const result = await generateWallpaper(prompt)
                          setNotice(
                            `Generation is coming soon. Your prompt is ready: “${result.prompt}”.`,
                          )
                        }}
                      >
                        Generate
                      </GlassActionButton>
                    </Field>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-0.5">
                      <p className="text-caption text-muted-foreground">Exports for iOS · GIF · PNG</p>
                      <GlassButton size="sm" onClick={onCycleScene} aria-label="Cycle scene">
                        {scene.name}
                      </GlassButton>
                    </div>
                  </GlassCard>
                </div>
              </div>
            </div>

            {notice && (
              <p
                role="status"
                className="mx-auto mt-4 max-w-[640px] rounded-2xl border border-border bg-surface px-4 py-3 text-center text-body-sm text-muted-foreground"
              >
                {notice}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
