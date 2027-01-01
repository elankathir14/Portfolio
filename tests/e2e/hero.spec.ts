import { test, expect } from "@playwright/test";

test("hero reacts to the pointer and skills can pause and resume", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#home");
  const wave = page.locator(".hero-visual svg");
  await wave.hover({ position: { x: 40, y: 55 } });
  await expect(wave).toHaveCSS("transform", /matrix3d/);
  const action = page.getByRole("link", { name: "Explore my work" });
  await action.hover({ position: { x: 30, y: 24 } });
  await expect(action).not.toHaveCSS("translate", "0px");
  const track = page.locator(".topic-track");
  await page.getByRole("button", { name: "Pause scrolling skills" }).click();
  await expect(track).toHaveCSS("animation-play-state", "paused");
  await page.getByRole("button", { name: "Resume scrolling skills" }).click();
  await expect(track).toHaveCSS("animation-play-state", "running");
});
test("reduced motion keeps all skills readable and mobile actions accessible", async ({
  page,
}) => {
  await page.goto("/#home");
  for (const width of [320, 390, 801, 1024, 1200, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(
      page.getByRole("button", { name: "Background music" }),
    ).toBeInViewport({ ratio: 1 });
    await expect(page.locator(".topic-track")).toHaveCSS(
      "animation-name",
      "none",
    );
    await expect(
      page.locator(".topic-track").getByRole("listitem"),
    ).toHaveCount(8);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page.locator("#projects h2")).toBeInViewport();
  await page.getByRole("link", { name: /Elankathir K.*home/ }).click();
  await page.getByRole("link", { name: "Get in touch" }).click();
  await expect(page.locator("#contact h2")).toBeInViewport();
});
