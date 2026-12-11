export function DeckViewer({ src, title }: { src: string; title: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-sm">
        <span className="font-medium">{title}</span>
        <a href={src} target="_blank" rel="noreferrer" className="text-muted hover:text-fg">
          Open full screen ↗
        </a>
      </div>
      <iframe
        src={`${src}#view=FitH`}
        title={title}
        loading="lazy"
        data-lenis-prevent
        className="h-[70vh] min-h-[420px] w-full bg-white"
      />
    </div>
  );
}
