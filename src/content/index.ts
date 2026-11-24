/**
 * Language-resolved content. Source records hold { ar, en } text; pages read
 * plain strings via useContent() (or getContent(locale) outside React).
 */
import { useMemo } from "react";
import {useSiteContent} from "./cms-context";
import type {CmsData} from "./cms-schema";
import { useLocale, type Locale } from "@/i18n/locale";
import { companyRecord, navLinkRecords, statRecords } from "./company";
import { categories as categoryRecords, projectRecords, type ProjectCategory } from "./projects";
import { serviceRecords } from "./services";
import { clientGroupRecords, clientRecords } from "./clients";
import { agencies, showcaseRecords } from "./showcase";
import type { ImageKey } from "./images";

export type { ProjectCategory } from "./projects";

export type Project = {
  slug: string;
  name: string;
  /** Both language names, so search matches either. */
  searchText: string;
  category: ProjectCategory;
  location?: string;
  areaM2?: number;
  image: ImageKey;
  gallery: ImageKey[];
  featured?: boolean;
  description?: string;
};
export type Service = {
  slug: string; title: string; short: string; intro: string; capabilities: string[];
  image: ImageKey; gallery: ImageKey[]; relatedCategories: ProjectCategory[];
};

function build(l: Locale, cms: CmsData = {}) {
  const companySource=cms.company ?? companyRecord;
  const projectSource=(cms.projects ?? projectRecords).filter(p=>!("visible" in p) || p.visible!==false);
  const serviceSource=(cms.services ?? serviceRecords).filter(p=>!("visible" in p) || p.visible!==false);
  const clientSource=cms.clients ?? clientRecords;
  const groupSource=cms.clients ? [{title:{ar:"",en:""},items:cms.clients}] : clientGroupRecords;
  const company = {
    ...companySource,
    name: companySource.name[l],
    shortName: companySource.shortName[l],
    address: companySource.address[l],
    chairman: { name: companySource.chairman.name[l], title: companySource.chairman.title[l] },
  };
  const stats = statRecords.map((s) => ({ value: s.value, label: s.label[l] }));
  const navLinks = navLinkRecords.map((n) => ({ to: n.to, label: n.label[l] }));
  const categories = categoryRecords.map((c) => ({ id: c.id, label: c.label[l] }));
  const categoryLabel = (id: ProjectCategory) => categories.find((c) => c.id === id)?.label ?? id;
  const projects: Project[] = projectSource.map((p) => ({
    ...p,
    name: p.name[l],
    ...("description" in p && p.description ? {description:p.description[l]} : {}),
    searchText: `${p.name.ar} ${p.name.en} ${p.location?.ar ?? ""} ${p.location?.en ?? ""}`.toLowerCase(),
    ...(p.location ? { location: p.location[l] } : { location: undefined }),
  })) as Project[];
  const services: Service[] = serviceSource.map((s) => ({
    ...s, title: s.title[l], short: s.short[l], intro: s.intro[l], capabilities: s.capabilities.map((c) => c[l]),
  }));
  const clientGroups = groupSource.map((g) => ({
    title: g.title[l],
    items: g.items.map((c) => ({ ...c, name: l === "en" && c.latin ? c.latin : c.name })),
  }));
  const clients = clientSource.map((c) => ({ ...c, name: l === "en" && c.latin ? c.latin : c.name }));
  const showcase = showcaseRecords.map((g) => ({
    ...g, label: g.label[l], headline: g.headline[l],
    items: g.items.map((i) => ({ ...i, title: i.title[l], caption: i.caption[l] })),
  }));
  const getProject = (slug: string) => projects.find((p) => p.slug === slug);
  const getService = (slug: string) => services.find((s) => s.slug === slug);
  const formatArea = (m2: number) => `${m2.toLocaleString("en-US")} ${l === "en" ? "m²" : "م²"}`;
  const relatedProjects = (p: Project, n = 3) => {
    const same = projects.filter((x) => x.slug !== p.slug && x.category === p.category);
    const rest = projects.filter((x) => x.slug !== p.slug && x.category !== p.category);
    return [...same, ...rest].slice(0, n);
  };
  return { locale: l, company, stats, navLinks, categories, categoryLabel, projects, services, clientGroups, clients, showcase, agencies, getProject, getService, formatArea, relatedProjects };
}

const cache: Partial<Record<Locale, ReturnType<typeof build>>> = {};
export type Content = ReturnType<typeof build>;
export const getContent = (l: Locale,cms:CmsData={}): Content => Object.keys(cms).length ? build(l,cms) : (cache[l] ??= build(l));
export function useContent(): Content {
  const l = useLocale();
  const cms=useSiteContent();
  return useMemo(() => getContent(l,cms), [l,cms]);
}

/** Filter by category and free-text query (matches Arabic or English names/locations). */
export function filterProjects(list: Project[], category: string, query: string) {
  const q = query.trim().toLowerCase();
  return list.filter((p) => (category === "all" || p.category === category) && (!q || p.searchText.includes(q)));
}
