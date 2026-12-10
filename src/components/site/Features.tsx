const FACTS = [
  {
    fig: 'Fig 0.1',
    stat: '32',
    title: 'Ready-made worlds',
    body: 'Layered pixel-art scenes already loop behind the glass — pick one or describe a new one.',
  },
  {
    fig: 'Fig 0.2',
    stat: '∞',
    title: 'Depth that moves',
    body: 'Each plane scrolls at its own pace so meadows, oceans, and deserts feel alive.',
  },
  {
    fig: 'Fig 0.3',
    stat: '1',
    title: 'Wallpaper mode',
    body: 'Open any scene fullscreen with ?wallpaper=true&scene=<id> for desktop apps like Plash.',
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-[1320px] px-6 py-28 sm:px-10 md:py-40">
      <h2 className="mx-auto max-w-[20ch] text-center font-display text-[32px] leading-[1.06] tracking-[-0.01em] text-balance text-foreground sm:text-[48px]">
        Built for depth
      </h2>
      <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8">
        {FACTS.map((item) => (
          <div key={item.fig} className="flex flex-col items-center text-center">
            <p className="font-mono text-caption text-muted-foreground">{item.fig}</p>
            <p className="mt-6 text-[64px] leading-none font-semibold tracking-[-0.05em] text-foreground tabular-nums sm:text-[80px]">
              {item.stat}
            </p>
            <p className="mt-4 text-lead font-medium tracking-[-0.01em] text-foreground">{item.title}</p>
            <p className="mt-3 max-w-[32ch] text-body leading-relaxed text-pretty text-muted-foreground">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
