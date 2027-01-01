import { expect, test } from "@playwright/test";
import { orderedProjects } from "../../src/data/projects";
import { SOCIAL_LINKS } from "../../src/data/identity";

test("renders hero, 5 projects in order, and passes desktop/tablet/mobile overflow checks", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));

  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [375, 812],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "ELANKATHIR",
    );
    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(scrollWidth).toBeLessThanOrEqual(width);
  }

  for (const p of orderedProjects) {
    await expect(page.locator(`#${p.id} h3`)).toHaveText(p.title);
    await expect(
      page.locator(`#${p.id}`).getByRole("link", { name: /GitHub/i }),
    ).toHaveAttribute("href", p.github);
  }
  expect(errors).toEqual([]);
});

test("supports WebGL-unavailable fallback and reduced-motion accessibility", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(
    page.locator('[data-webgl-fallback="reduced"]'),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/");
  await expect(
    page.locator('[data-webgl-fallback="fallback"]'),
  ).toBeVisible();
});

test("filters projects, opens case study modal, and toggles command palette", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: /Open quick navigation palette/i })
    .click();
  const palette = page.getByRole("dialog", {
    name: "Quick navigation command palette",
  });
  await expect(palette).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(palette).not.toBeVisible();

  await page.locator("main").focus();
  await page.keyboard.press("Control+k");
  await expect(palette).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(palette).not.toBeVisible();

  const projectFilters = page.getByRole("group", {
    name: "Filter projects by category",
  });
  await projectFilters.getByRole("button", { name: "Full Stack", exact: true }).click();
  await expect(page.locator("#gatepool")).toBeVisible();
  await expect(page.locator("#vehicle-service-booking")).toBeVisible();
  await expect(page.locator("#aquatrace-ai")).toHaveCount(0);

  await projectFilters.getByRole("button", { name: "All", exact: true }).click();
  await page
    .locator("#aquatrace-ai")
    .getByRole("button", { name: /Case Study/i })
    .click();
  const modal = page.getByRole("dialog");
  await expect(modal).toBeVisible();
  await expect(modal).toContainText("YOLOv8");
  await page.keyboard.press("Escape");
  await expect(modal).not.toBeVisible();
});

test("navigates skill carousel, journey filters, certificates, and SEO metadata", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Next skill domain" }).click();
  await expect(page.locator("#skills")).toContainText("02 / 08");

  await page.getByRole("button", { name: "Internship", exact: true }).click();
  await expect(page.locator("#journey")).toContainText("Thiranex");

  await page
    .getByRole("button", { name: /Inspect Machine Learning Foundation/i })
    .click();
  await expect(
    page.getByRole("dialog", { name: "Certificate viewer" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");

  const canonical = await page
    .locator("link[rel=canonical]")
    .getAttribute("href");
  expect(canonical).toBe("https://elankathir-portfolio.vercel.app/");
  const ld = JSON.parse(
    await page.locator('script[type="application/ld+json"]').innerText(),
  );
  expect(ld.mainEntity.sameAs).toContain(SOCIAL_LINKS.github);
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    canonical!,
  );
});
