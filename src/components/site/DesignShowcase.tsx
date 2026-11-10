import { useState } from "react";
import { useContent } from "@/content";
import { useT } from "@/i18n";
import { IllustrativeBadge, Label } from "./primitives";

export function DesignShowcase() {
  const t = useT();
  const { agencies, showcase } = useContent();
  const [active, setActive] = useState(0);
  const group = showcase[active]!;
  const [first, ...rest] = group.items;

  return (
    <section className="py-28 md:py-44">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-foreground/15 pb-8">
          <div>
            <Label n="04">DESIGN STUDIO</Label>
            <h2 className="display-md mt-6 max-w-3xl pb-[0.12em]">{group.headline}</h2>
          </div>
          <div role="tablist" className="flex flex-wrap gap-x-8 gap-y-3">
            {showcase.map((g, i) => (
              <button
                key={g.key}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`group text-start transition-opacity ${i === active ? "opacity-100" : "opacity-45 hover:opacity-80"}`}
              >
                <span className="label-en block">{String(i + 1).padStart(2, "0")} / {g.en}</span>
                <span className={`mt-1 block border-b pb-1 text-lg font-semibold ${i === active ? "border-foreground" : "border-transparent"}`}>
                  {g.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div key={group.key} className="animate-pagein mt-12 grid gap-6 md:grid-cols-12">
          {first && (
            <figure className="hover-crop relative overflow-hidden md:col-span-7 md:row-span-2">
              <img src={first.src} alt={first.title} className="h-full min-h-[22rem] w-full object-cover" loading="lazy" />
              <IllustrativeBadge />
              <figcaption className="absolute inset-x-0 bottom-0 bg-charcoal/60 p-6 text-on-image">
                <p className="text-2xl font-bold">{first.title}</p>
                <p className="mt-1 opacity-80">{first.caption}</p>
              </figcaption>
            </figure>
          )}
          {rest.map((it) => (
            <figure key={it.src} className="md:col-span-5">
              <div className="hover-crop relative aspect-[16/10] overflow-hidden">
                <img src={it.src} alt={it.title} className="h-full w-full object-cover" loading="lazy" />
                <IllustrativeBadge />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-foreground/15 pt-3">
                <span className="text-lg font-semibold">{it.title}</span>
                <span className="text-sm text-muted-foreground">{it.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-24 grid items-center gap-10 border-t border-foreground/15 pt-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Label>CERTIFIED AGENCIES</Label>
            <p className="mt-4 text-2xl font-bold">{t.home.agencies}</p>
          </div>
          <ul className="grid grid-cols-3 gap-6 md:col-span-8 md:grid-cols-5">
            {agencies.map((a) => (
              <li key={a.src} className="flex h-20 items-center justify-center bg-card p-3 grayscale transition hover:grayscale-0">
                <img src={a.src} alt={a.name} className="max-h-full max-w-full object-contain" loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
