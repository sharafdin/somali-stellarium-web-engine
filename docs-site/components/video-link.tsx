import { Play } from 'lucide-react';

export function VideoLink({ href, title }: { href: string; title?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="not-prose mb-6 flex items-center gap-3 rounded-xl border bg-fd-card p-4 text-fd-card-foreground no-underline transition-colors hover:bg-fd-accent/80"
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-500">
        <Play className="size-5 fill-current" />
      </div>
      <div className="flex flex-col text-left">
        <span className="text-sm font-semibold">Watch the video{title ? `: ${title}` : ''}</span>
        <span className="text-xs text-fd-muted-foreground">Optional — the full lesson is written out below either way</span>
      </div>
    </a>
  );
}
