export function ApiSection() {
  return (
    <section id="api" className="mx-auto max-w-[1320px] scroll-mt-14 p-2 sm:p-3">
      <div className="rounded-[28px] bg-[linear-gradient(to_bottom,var(--background),var(--muted)_420px)] px-6 pt-24 pb-14 sm:px-12 md:pt-32 md:pb-16">
        <div className="mx-auto flex max-w-[34rem] flex-col items-center gap-4 text-center">
          <h2 className="font-display text-[32px] leading-[1.06] tracking-[-0.01em] text-balance text-foreground sm:text-[48px]">
            API
          </h2>
          <p className="max-w-[46ch] text-lead text-pretty text-muted-foreground">
            Programmatic generation is on the roadmap. The Generate control already calls one stubbed hook so a backend can drop in cleanly.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-[1040px] gap-5 md:grid-cols-[5fr_6fr] md:items-start">
          <div className="rounded-2xl border border-border bg-surface px-4 py-4 text-left">
            <p className="font-mono text-caption text-muted-foreground">generate.ts</p>
            <p className="mt-3 text-body leading-relaxed text-muted-foreground">
              Wire <code className="font-mono text-foreground">generateWallpaper(prompt)</code> to your AI service. Until then it returns a polished coming-soon state instead of an alert.
            </p>
          </div>

          <pre className="overflow-x-auto rounded-2xl border border-border bg-code p-5 text-left font-mono text-ui leading-relaxed text-foreground">
{`POST /v1/generate
{
  "prompt": "Northern lights over snowy mountains",
  "format": "gif",
  "layers": 5
}`}
          </pre>
        </div>
      </div>
    </section>
  )
}
