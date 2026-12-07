// Abstract conversation: skeleton lines only, no invented text.
export function ChatIllustration() {
  return (
    <div aria-hidden="true" className="flex w-full flex-col gap-3">
      <div className="ml-auto flex w-3/5 flex-col gap-1.5 rounded-xl rounded-br-sm bg-foreground/[0.08] p-3">
        <span className="h-1.5 w-full rounded-full bg-foreground/30" />
        <span className="h-1.5 w-2/3 rounded-full bg-foreground/30" />
      </div>
      <div className="flex w-4/5 flex-col gap-1.5 rounded-xl rounded-bl-sm border border-border p-3">
        <span className="h-1.5 w-full rounded-full bg-foreground/20" />
        <span className="h-1.5 w-11/12 rounded-full bg-foreground/20" />
        <span className="h-1.5 w-1/2 rounded-full bg-foreground/20" />
      </div>
      <div className="ml-auto flex w-2/5 flex-col gap-1.5 rounded-xl rounded-br-sm bg-foreground/[0.08] p-3">
        <span className="h-1.5 w-full rounded-full bg-foreground/30" />
      </div>
    </div>
  );
}
