import { expect, it } from "vitest";
import { orderedProjects } from "../../src/data/projects";
import { SOCIAL_LINKS } from "../../src/data/identity";

it("contains the five verified projects in exact display order", () => {
  expect(orderedProjects.map((p) => p.title)).toEqual([
    "AquaTrace AI",
    "BriefReady",
    "GatePool",
    "Vehicle Service Booking System",
    "Twiggy AI Agent",
  ]);
  expect(new Set(orderedProjects.map((p) => p.id)).size).toBe(5);
  orderedProjects.slice(1).forEach((p, idx) => {
    expect(p.displayOrder).toBeGreaterThan(orderedProjects[idx].displayOrder);
  });
});

it("points every project repository to Elankathir's GitHub profile and uses valid contact links", () => {
  for (const project of orderedProjects) {
    expect(project.github.startsWith(`${SOCIAL_LINKS.github}/`)).toBe(true);
    if (project.demo) {
      expect(project.demo.url).toMatch(/^https:\/\//);
    }
  }
  expect(SOCIAL_LINKS.email).toMatch(/^mailto:.+@.+$/);
});
