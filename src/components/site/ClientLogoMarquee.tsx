import type { Content } from "@/content";
import { cn } from "@/lib/utils";

type Client = Content["clients"][number];

function ClientTile({ c }: { c: Client }) {
  const dark = c.logoTone === "dark";
  return (
    <li className="me-3 shrink-0 sm:me-5">
      <div
        className={cn(
          "flex h-24 w-32 flex-col items-center justify-center gap-1.5 rounded-md border border-s p-2.5 sm:h-32 sm:w-48 sm:gap-2 sm:p-4",
          dark ? "bg-deep" : "bg-on-image",
        )}
      >
        {c.logoUrl ? (
          <img src={c.logoUrl} alt={c.name} loading="lazy" className="max-h-12 max-w-full object-contain sm:max-h-16" />
        ) : (
          <span className={cn("text-center text-sm font-semibold", dark ? "text-deep-foreground" : "text-deep")}>{c.name}</span>
        )}
        <span
          className={cn(
            "w-full truncate text-center text-[0.62rem] leading-4 sm:text-[0.68rem]",
            dark ? "text-deep-foreground/70" : "text-deep/60",
          )}
        >
          {c.name}
        </span>
      </div>
    </li>
  );
}

/**
 * Every client logo on uniform tiles, travelling side by side in two bands
 * moving in opposite directions. Tiles stay light so the logos read in both
 * themes; the list is duplicated so the loop is seamless.
 */
export function ClientLogoMarquee({ items }: { items: Content["clients"] }) {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)].filter((r) => r.length > 0);
  return (
    <div className="space-y-3 sm:space-y-5">
      {rows.map((row, i) => (
        <div
          key={i}
          dir="ltr"
          className="marquee-row group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
          <ul
            className={cn(
              "marquee-track flex w-max",
              i % 2 ? "animate-marquee-rev" : "animate-marquee",
              "group-hover:[animation-play-state:paused]",
            )}
          >
            {[...row, ...row].map((c, k) => (
              <ClientTile key={`${c.name}-${k}`} c={c} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
