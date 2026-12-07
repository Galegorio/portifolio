// Real request/response pairs taken from TaskMindAPI's docs/API.md.
export function ApiIllustration() {
  return (
    <div aria-hidden="true" className="text-muted w-full font-mono text-[11px] leading-relaxed">
      <p>
        <span className="text-foreground">POST</span> /api/tasks
      </p>
      <p className="pl-3">
        {"{ "}&quot;id&quot;: 101, &quot;priority&quot;: 3 {"}"}
      </p>
      <p className="mb-3">
        <span className="text-foreground">→ 201</span> Created
      </p>
      <p>
        <span className="text-foreground">GET</span> /api/tasks/pending
      </p>
      <p>
        <span className="text-foreground">→ 200</span> [102, 104, 101, 105]
      </p>
    </div>
  );
}
