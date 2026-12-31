/** The title is a real heading: an h2, or `titleAs="h3"` where the callout belongs to the h2 section above it. */
export function Callout({ id, title, titleAs: Title = "h2", tone = "info", children }: { id?: string; title?: string; titleAs?: "h2" | "h3"; tone?: "info" | "warning" | "success"; children: React.ReactNode }) {
  return (
    <aside id={id} className={`callout callout--${tone}`} aria-label={title}>
      {title && <Title className="callout-title">{title}</Title>}
      <div className="callout-body">{children}</div>
    </aside>
  );
}
