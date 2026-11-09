import type { ClientGroup } from "@/content/clients";

export function ClientLogoGrid({ items }: { items: ClientGroup["items"] }) {
  return (
    <ul className="grid grid-cols-2 border-t border-r md:grid-cols-4">
      {items.map((c) => (
        <li key={c.name} className="flex min-h-36 flex-col items-center justify-center gap-2 border-b border-l bg-card p-6 text-center transition-colors hover:bg-sage">
          {c.logoUrl ? (
            <img src={c.logoUrl} alt={c.name} className="max-h-12 object-contain" loading="lazy" />
          ) : (
            <>
              <span className="text-lg font-semibold text-forest">{c.name}</span>
              {c.latin && <span className="latin text-xs tracking-wider text-muted-foreground uppercase">{c.latin}</span>}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
