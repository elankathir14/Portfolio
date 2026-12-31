import { test, expect } from "@playwright/test";
import { degree, skillCount } from "../../src/data/profile";
import { orderedProjects } from "../../src/data/portfolio";

test("keyboard selection shows the matching project and preserves focus", async ({
  page,
}) => {
  await page.goto("/#skills");
  for (const [category, id] of [
    ["Web development", "task-flow"],
    ["Backend", "vehicle-service-booking"],
    ["AI & data", "aquatrace-ai"],
  ]) {
    const option = page.getByRole("button", { name: category, exact: true });
    await option.focus();
    await page.keyboard.press("Enter");
    await expect(option).toBeFocused();
    await expect(option).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.locator(".skill-options [aria-pressed=true]"),
    ).toHaveCount(1);
    await page.getByRole("link", { name: "View project" }).click();
    await expect(page.locator("#" + id + " h3")).toBeInViewport();
    await page.goBack();
  }
  await page.getByRole("button", { name: "Core skills" }).click();
  await expect(
    page.getByRole("link", { name: "Explore my GitHub" }),
  ).toHaveAttribute("href", "https://github.com/elankathir14");
});
test("mobile timeline opens by keyboard and links to certifications", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/#education");
  await expect(page.getByText(/My current CGPA/)).toBeVisible();
  const school = page.locator("summary").filter({ hasText: "AKT School" });
  await school.focus();
  await page.keyboard.press("Space");
  await expect(page.getByText(/83% in HSC/)).toBeVisible();
  await page.locator("summary").filter({ hasText: "Pega" }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await page.getByText("View certifications").click();
  await expect(page.locator("#certifications h2")).toBeInViewport();
});
for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test("profile figures settle with " + reducedMotion, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.setViewportSize({ width: 390, height: 740 });
    await page.goto("/#home");
    const figures = page.locator(".stats dd [aria-hidden]");
    await page.locator(".stats").scrollIntoViewIfNeeded();
    if (reducedMotion === "no-preference")
      await expect(figures.first()).not.toHaveText(String(degree.cgpa));
    await expect(figures).toHaveText(
      [degree.cgpa, orderedProjects.length, skillCount, degree.graduation].map(
        String,
      ),
    );
    await page.getByRole("link", { name: "Explore AquaTrace AI" }).click();
    await expect(page.locator("#aquatrace-ai h3")).toBeInViewport();
  });
}
