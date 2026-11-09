import { Link } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company, navLinks } from "@/content/company";
import { services } from "@/content/services";
import { Logo } from "./primitives";

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-deep-foreground">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
        <div>
          <Logo className="size-20" />
          <p className="display-md mt-10 text-on-image">نُشيّد المساحات.<br /><span className="text-on-image/40">ونصنع الأثر.</span></p>
          <p className="mt-6 max-w-sm leading-7 text-deep-foreground/70">
            {company.nameAr}. منذ عام {company.founded} نقدم حلولًا متكاملة في المقاولات والتشطيبات واللاندسكيب وشبكات الري وحمامات السباحة.
          </p>
        </div>
        <FooterCol title="الموقع">
          {navLinks.map((l) => (
            <li key={l.to}><Link to={l.to} className="hover:text-on-image">{l.label}</Link></li>
          ))}
        </FooterCol>
        <FooterCol title="خدماتنا">
          {services.map((s) => (
            <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-on-image">{s.title}</Link></li>
          ))}
        </FooterCol>
        <FooterCol title="تواصل معنا">
          <li><a href={company.phoneHref} className="flex items-center gap-2 hover:text-on-image"><Phone className="size-4" aria-hidden /><span className="latin">{company.phone}</span></a></li>
          <li><a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-on-image"><MessageCircle className="size-4" aria-hidden />واتساب</a></li>
          <li><a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-on-image"><Mail className="size-4" aria-hidden /><span className="latin">{company.email}</span></a></li>
          <li className="flex items-start gap-2"><MapPin className="mt-1 size-4 shrink-0" aria-hidden />{company.address}</li>
        </FooterCol>
      </div>
      <div className="border-t border-on-image/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-deep-foreground/55 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} بيتكو PITCO. جميع الحقوق محفوظة.</p>
          <p className="latin">{company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="label-en text-on-image/45">{title}</h3>
      <ul className="mt-5 space-y-3 text-deep-foreground/75">{children}</ul>
    </div>
  );
}
