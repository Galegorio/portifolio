type TableOfContentsProps = { label: string; items: { id: string; title: string }[] };

export function TableOfContents({ label, items }: TableOfContentsProps) {
  return (
    <nav aria-label={label} className="hidden lg:block">
      <div className="sticky top-[calc(var(--spacing-nav)+2rem)] flex flex-col gap-4">
        <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">{label}</p>
        <ol className="flex flex-col gap-2 border-l border-border text-sm">
          {items.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="-ml-px flex gap-3 border-l border-transparent py-0.5 pl-4 text-muted transition-colors hover:border-foreground hover:text-foreground"
              >
                <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                {item.title}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
