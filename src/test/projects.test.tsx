import { describe, expect, it } from "vitest";
import { filterProjects, projects } from "@/content/projects";

describe("portfolio filters", () => {
  it("returns all 21 projects for the 'all' category", () => {
    expect(filterProjects(projects, "all", "")).toHaveLength(21);
  });
  it("filters sports projects to the 4 listed", () => {
    expect(filterProjects(projects, "sports", "")).toHaveLength(4);
  });
  it("searches by location", () => {
    expect(filterProjects(projects, "all", "شرم الشيخ").map((p) => p.slug)).toEqual(["reef-oasis", "golf-sinai"]);
  });
});
