import { expect, test } from "@playwright/test";
for (const [width, height] of [
  [320, 700],
  [390, 844],
  [768, 1024],
  [1440, 900],
]) {
  test("sticky navigation at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.getByRole("button", { name: "Skip intro" }).click();
    await page.evaluate(() => document.fonts.ready);
    if (width === 320) {
      const overflow = await page
        .locator(".hero-visual")
        .evaluate((element) => element.scrollWidth - element.clientWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    }
    const menu = page.getByRole("button", { name: "Menu" });
    if (width < 1024) {
      await menu.click();
      await page.keyboard.press("Escape");
      await expect(menu).toBeFocused();
      await menu.click();
    }
    await page
      .getByRole("navigation")
      .getByText("Projects", { exact: true })
      .click();
    await expect(page).toHaveURL(/#projects$/);
    if (width < 1024)
      await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("banner")).toBeInViewport({ ratio: 1 });
    await expect(page.locator("#projects h2")).toBeInViewport();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  });
}
test("system follows OS, overrides survive reload and system can be restored", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Skip intro" }).click();
  const theme = page.getByLabel("Colour theme");
  const body = page.locator("body");
  await expect(theme).toHaveValue("system");
  await expect(body).toHaveCSS("background-color", "rgb(248, 250, 252)");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(body).toHaveCSS("background-color", "rgb(3, 8, 20)");
  await theme.selectOption("light");
  await page.reload();
  await expect(body).toHaveCSS("background-color", "rgb(248, 250, 252)");
  await theme.selectOption("dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(body).toHaveCSS("background-color", "rgb(3, 8, 20)");
  await theme.selectOption("system");
  await expect(body).toHaveCSS("background-color", "rgb(248, 250, 252)");
});
