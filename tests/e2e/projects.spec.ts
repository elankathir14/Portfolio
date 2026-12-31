import { expect, test } from "@playwright/test";
import { orderedProjects } from "../../src/data/portfolio";

test("all five case studies open by keyboard and provide the intended external links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/#projects");
  await expect(page.locator(".project-card")).toHaveCount(5);
  for (const p of orderedProjects) {
    const card = page.locator("#" + p.id);
    const summary = card.locator("summary");
    await summary.focus();
    await page.keyboard.press("Enter");
    await expect(card.locator("h4")).toHaveText(p.question);
    await expect(card.locator("details p")).toBeVisible();
    await expect(card.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
      "href",
      p.github,
    );
    if (p.demo)
      await expect(
        card.getByRole("link", { name: new RegExp(p.demo.label) }),
      ).toHaveAttribute("href", p.demo.url);
    await expect(card.getByRole("link")).toHaveCount(p.demo ? 2 : 1);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
    await page.keyboard.press("Space");
    await expect(card.locator("details p")).toBeHidden();
  }
});
test("filters work and links can restore a filtered project", async ({
  page,
}) => {
  await page.goto("/#aquatrace-ai");
  for (const [label, count] of [
    ["AI", 2],
    ["Full stack", 2],
    ["All", 5],
    ["Frontend", 1],
  ] as const) {
    const button = page.getByRole("button", { name: label, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".project-card")).toHaveCount(count);
  }
  await expect(page.locator(".project-card h3")).toHaveText("TaskFlow");
  await page.getByRole("link", { name: "Explore AquaTrace AI" }).click();
  await expect(page.locator("#aquatrace-ai h3")).toBeInViewport();
  await expect(page.locator(".project-card")).toHaveCount(5);
});
test("tilt follows the mouse and respects reduced motion", async ({ page }) => {
  await page.goto("/#projects");
  const card = page.locator("#aquatrace-ai");
  await card.hover({ position: { x: 50, y: 80 } });
  await expect(card).toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await card.hover({ position: { x: 80, y: 120 } });
  await expect(card).toHaveCSS("transform", /matrix3d/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(card).toHaveCSS("transform", "none");
});
test("cold links land on the requested section or project", async ({
  page,
}) => {
  await page.goto("/#projects");
  await expect(page.locator("#projects h2")).toBeInViewport();
  await page.goto("/#gatepool");
  await page.reload();
  await expect(page.locator("#gatepool h3")).toBeInViewport();
});
