import { expect, it } from "vitest";
import { IDENTITY, JOURNEY_MILESTONES } from "../../src/data/identity";
import { orderedProjects } from "../../src/data/projects";
import { SKILL_DOMAINS } from "../../src/data/skills";
import { certificates } from "../../src/data/certificates";

it("maps every skill domain strictly to existing verified projects", () => {
  const projectIds = new Set(orderedProjects.map((p) => p.id));
  expect(SKILL_DOMAINS.length).toBe(8);
  for (const domain of SKILL_DOMAINS) {
    expect(domain.projectIds.length).toBeGreaterThan(0);
    for (const id of domain.projectIds) {
      expect(projectIds.has(id)).toBe(true);
    }
  }
});

it("preserves verified academic identity and certificates", () => {
  expect(IDENTITY.name).toBe("Elankathir K");
  expect(IDENTITY.college).toBe("VSB Engineering College, Karur");
  expect(IDENTITY.academicYears).toBe("2025–2029");
  expect(JOURNEY_MILESTONES.length).toBe(4);
  expect(certificates.length).toBe(13);
});
