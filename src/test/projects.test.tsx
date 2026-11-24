import { describe, expect, it } from "vitest";
import { filterProjects, getContent } from "@/content";
import { localeFromPath, stripLocale, withLocale } from "@/i18n/locale";

const ar = getContent("ar").projects;
const en = getContent("en").projects;

describe("portfolio filters", () => {
  it("returns all 63 reference projects without the removed Nubaria project in both languages", () => {
    expect(filterProjects(ar, "all", "")).toHaveLength(63);
    expect(filterProjects(en, "all", "")).toHaveLength(63);
    expect(ar.some((project) => project.slug === 'nubaria-power')).toBe(false);
    expect(en.some((project) => project.slug === 'nubaria-power')).toBe(false);
  });
  it("filters sports projects to the 17 listed", () => {
    expect(filterProjects(en, "sports", "")).toHaveLength(17);
  });
  it("searches by location in Arabic and English", () => {
    expect(filterProjects(ar, "all", "شرم الشيخ").map((p) => p.slug)).toEqual(["reef-oasis", "golf-sinai", "delta-sharm-village", "pansieh-company", "amigo-mall"]);
    expect(filterProjects(en, "all", "sharm").map((p) => p.slug)).toEqual(["reef-oasis", "golf-sinai", "delta-sharm-village", "pansieh-company", "amigo-mall"]);
  });
});

describe("language URLs", () => {
  it("keeps Arabic unprefixed and English under /en", () => {
    expect(withLocale("ar", "/projects")).toBe("/projects");
    expect(withLocale("en", "/projects")).toBe("/en/projects");
    expect(withLocale("en", "/")).toBe("/en");
  });
  it("switches language while staying on the same page", () => {
    expect(stripLocale("/en/projects/golf-sinai")).toBe("/projects/golf-sinai");
    expect(localeFromPath("/en")).toBe("en");
    expect(localeFromPath("/projects")).toBe("ar");
  });
});
