import type { Content } from "@/content";

export function ClientLogoGrid({ items }: { items: Content["clientGroups"][number]["items"] }) {
  return (
    <ul className="grid grid-cols-2 border-t border-s md:grid-cols-4">
      {items.map((c) => (
        <li key={c.name} className="flex min-h-36 flex-col items-center justify-center gap-2 border-b border-e bg-card p-6 text-center transition-colors hover:bg-sage">
          {c.logoUrl ? (
            <img src={c.logoUrl} alt={c.name} className="max-h-12 object-contain" loading="lazy" />
          ) : (
            <>
              <span className="text-lg font-semibold text-forest">{c.name}</span>
              {c.latin && c.latin !== c.name && <span className="latin text-xs tracking-wider text-muted-foreground uppercase">{c.latin}</span>}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
