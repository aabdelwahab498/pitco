import { Link } from "@tanstack/react-router";
import { company, navLinks } from "@/content/company";
import { services } from "@/content/services";
import { Logo, WhatsAppLink } from "./primitives";

export function SiteFooter() {
  return (
    <footer className="border-t border-charcoal/10 bg-sage/60">
      <div className="container-site grid gap-12 py-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo className="size-16" />
          <p className="mt-8 max-w-xs text-sm leading-7 text-muted-foreground">
            {company.nameAr}. منذ عام {company.founded}.
          </p>
        </div>
        <Col title="الموقع" className="md:col-span-2">
          {navLinks.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-charcoal">{l.label}</Link></li>)}
        </Col>
        <Col title="الخدمات" className="md:col-span-3">
          {services.map((s) => <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-charcoal">{s.title}</Link></li>)}
        </Col>
        <Col title="تواصل" className="md:col-span-3">
          <li><a href={company.phoneHref} className="latin hover:text-charcoal">{company.phone}</a></li>
          <li><a href={`mailto:${company.email}`} className="latin hover:text-charcoal">{company.email}</a></li>
          <li><WhatsAppLink className="inline-flex items-center gap-2 hover:text-charcoal" /></li>
          <li><a href={company.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-charcoal">{company.address}</a></li>
        </Col>
      </div>
      <div className="container-site flex flex-col gap-2 border-t border-charcoal/10 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {company.shortName} — جميع الحقوق محفوظة.</p>
        <p className="label-en text-[9px]">Construction · Landscape · Irrigation</p>
      </div>
    </footer>
  );
}

function Col({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="text-xs text-leaf">{title}</p>
      <ul className="mt-5 space-y-3 text-sm text-charcoal/70">{children}</ul>
    </div>
  );
}
