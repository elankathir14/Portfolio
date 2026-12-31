import { expect, it } from "vitest";
import { skillGroups, skillCount } from "../../src/data/profile";
import { orderedProjects } from "../../src/data/portfolio";

it("uses existing projects in the skill explorer", () => {
  const ids = orderedProjects.map((project) => project.id);
  for (const group of skillGroups) {
    if (group.project) expect(ids).toContain(group.project);
  }
});
it("counts shared skills only once", () => {
  const names = skillGroups.flatMap((group) => group.skills);
  expect(skillCount).toBe(
    names.filter((name, index) => names.indexOf(name) === index).length,
  );
});
