// Abstract conversation: skeleton lines only, no invented text.
export function ChatIllustration() {
  return (
    <div aria-hidden="true" className="flex w-full flex-col gap-3">
      <div className="bg-foreground/[0.08] ml-auto flex w-3/5 flex-col gap-1.5 rounded-xl rounded-br-sm p-3">
        <span className="bg-foreground/30 h-1.5 w-full rounded-full" />
        <span className="bg-foreground/30 h-1.5 w-2/3 rounded-full" />
      </div>
      <div className="border-border flex w-4/5 flex-col gap-1.5 rounded-xl rounded-bl-sm border p-3">
        <span className="bg-foreground/20 h-1.5 w-full rounded-full" />
        <span className="bg-foreground/20 h-1.5 w-11/12 rounded-full" />
        <span className="bg-foreground/20 h-1.5 w-1/2 rounded-full" />
      </div>
      <div className="bg-foreground/[0.08] ml-auto flex w-2/5 flex-col gap-1.5 rounded-xl rounded-br-sm p-3">
        <span className="bg-foreground/30 h-1.5 w-full rounded-full" />
      </div>
    </div>
  );
}
