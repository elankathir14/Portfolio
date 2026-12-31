import { expect, it } from "vitest";
import { orderedProjects, links } from "../../src/data/portfolio";
it("keeps project identifiers unique and priorities strictly increasing", () => {
  expect(new Set(orderedProjects.map((p) => p.id)).size).toBe(
    orderedProjects.length,
  );
  orderedProjects
    .slice(1)
    .forEach((p, i) =>
      expect(p.displayOrder).toBeGreaterThan(orderedProjects[i].displayOrder),
    );
});
it("points project sources to the public profile and supplies a contact link", () => {
  for (const p of orderedProjects)
    expect(p.github.startsWith(links.github + "/")).toBe(true);
  expect(links.email).toMatch(/^mailto:.+@.+$/);
});
