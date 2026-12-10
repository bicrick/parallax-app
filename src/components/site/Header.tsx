import { GlassButton, GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass'

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#api', label: 'API' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" className="inline-flex items-center gap-2 text-foreground no-underline">
          <img
            src={`${import.meta.env.BASE_URL}parallax-logo-cropped.png`}
            alt=""
            className="size-7 object-contain"
          />
          <span className="text-[15px] tracking-[-0.02em]">
            <span className="font-light">Para</span>
            <span className="font-semibold">llax</span>
          </span>
        </a>

        <nav className="hidden md:block" aria-label="Primary">
          <GlassButtonGroup aria-label="Sections" size="md">
            {LINKS.map((link) => (
              <GlassButtonGroupItem key={link.href} asChild>
                <a href={link.href}>{link.label}</a>
              </GlassButtonGroupItem>
            ))}
          </GlassButtonGroup>
        </nav>

        <GlassButton asChild material="tinted" className="bg-neutral-900 text-white" size="md">
          <a href="#generate">Get Started</a>
        </GlassButton>
      </div>
    </header>
  )
}
