import { useState } from "react";
import { Plus } from "lucide-react";
import { useT } from "@/i18n";
import { useContent } from "@/content";
import { referenceGroups as fallbackGroups } from "@/content/references";
import {useSiteContent} from "@/content/cms-context";
import {Button} from "@/components/ui/button";
import { Label, Reveal } from "./primitives";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/** Full reference ledger: sectors as expandable rows, each item with location and area. */
export function ReferenceList() {
  const t = useT();
  const { locale: l, formatArea,projects,categories } = useContent();
  const cms=useSiteContent();
  const referenceGroups=cms.projects ? categories.filter(c=>c.id!=="all").map(c=>({id:c.id,title:{ar:c.label,en:c.label},items:projects.filter(p=>p.category===c.id).map(p=>({name:{ar:p.name,en:p.name},...(p.location?{location:{ar:p.location,en:p.location}}:{}),...(p.areaM2?{areaM2:p.areaM2}:{}),note:undefined}))})).filter(g=>g.items.length) : fallbackGroups;
  const [open, setOpen] = useState<string | null>(referenceGroups[0]?.id ?? null);
  const total = referenceGroups.reduce((n, g) => n + g.items.length, 0);
  return (
    <section className="container-site py-24 md:py-32" id="references">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-3"><Label n="—">{t.projects.refLabel} / {total}</Label></div>
        <div className="md:col-span-9">
          <h2 className="text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.3] font-extralight text-charcoal">{t.projects.refTitle}</h2>
          <p className="mt-5 max-w-xl leading-8 text-muted-foreground">{t.projects.refIntro}</p>
        </div>
      </div>
      <div className="mt-14 border-t border-charcoal/15">
        {referenceGroups.map((g, gi) => {
          const isOpen = open === g.id;
          return (
            <Reveal key={g.id} className="border-b border-charcoal/15">
              <Button variant="ghost" type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : g.id)}
                className="group h-auto whitespace-normal grid w-full grid-cols-[2.5rem_1fr_auto_auto] items-baseline gap-4 py-6 text-start md:grid-cols-[4rem_1fr_auto_auto] md:py-8">
                <span className="label-en text-muted-foreground">{pad(gi + 1)}</span>
                <span className={cn("text-xl font-light transition-colors md:text-3xl", isOpen ? "text-charcoal" : "text-charcoal/60 group-hover:text-charcoal")}>{g.title[l]}</span>
                <span className="latin text-xs text-muted-foreground">{pad(g.items.length)} {t.projects.refCount}</span>
                <Plus className={cn("size-4 self-center text-charcoal transition-transform duration-500", isOpen && "rotate-45")} aria-hidden />
              </Button>
              <div className={cn("grid transition-[grid-template-rows] duration-700 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <div className="overflow-hidden md:ps-16">
                  <ol className="grid gap-x-10 pb-10 md:grid-cols-2">
                    {g.items.map((it, i) => (
                      <li key={i} className="flex items-baseline justify-between gap-6 border-t border-charcoal/10 py-4">
                        <div>
                          <p className="text-[15px] text-charcoal">{it.name[l]}</p>
                          {(it.location || it.note) && <p className="mt-1 text-xs leading-6 text-muted-foreground">{[it.location?.[l], it.note?.[l]].filter(Boolean).join(" · ")}</p>}
                        </div>
                        {it.areaM2 && <span className="latin shrink-0 text-sm text-leaf">{formatArea(it.areaM2)}</span>}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
