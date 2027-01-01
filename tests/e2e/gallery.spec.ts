import { test, expect } from "@playwright/test";
import { certificates } from "../../src/data/certificates";
test("certificate viewer follows the complete sequence and wraps", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await page.goto("/#certifications");
  await page
    .getByRole("button", { name: "View Machine Learning Foundation" })
    .click();
  const dialog = page.getByRole("dialog");
  for (const item of certificates) {
    const scan = dialog.getByRole("img");
    await expect(scan).toHaveAttribute(
      "src",
      "/certificates/" + item.id + ".webp",
    );
    await expect
      .poll(() => scan.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(700);
    await page.keyboard.press("ArrowRight");
  }
  await expect(dialog.getByRole("img")).toHaveAttribute(
    "src",
    "/certificates/1.webp",
  );
  await dialog.getByText("Zoom").click();
  await expect(dialog.getByText("Fit")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await page.getByRole("button", { name: "Previous certificate" }).click();
  await expect(page.getByText("Python Basics", { exact: true })).toBeVisible();
});
test("curiosity lab maps each topic to its project", async ({ page }) => {
  await page.goto("/#lab");
  const controls = page.locator(".stars button");
  for (const button of await controls.all()) {
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const id = await page.locator(".experiment a").getAttribute("href");
    await expect(page.locator(id!)).toHaveCount(1);
  }
});
test("gallery advances, pauses and responds to swipes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await page.clock.install();
  await page.goto("/#certifications");
  await page.getByRole("button", { name: "Play gallery" }).click();
  await page.clock.runFor(5200);
  const first = page.locator(".gallery article h3").first();
  await expect(first).toHaveText(certificates[1].title);
  await page.getByRole("button", { name: "Pause gallery" }).click();
  await page.clock.runFor(5200);
  await expect(first).toHaveText(certificates[1].title);
  await page.locator(".gallery-window").evaluate((el) => {
    for (const [type, x] of [
      ["touchstart", 270],
      ["touchend", 90],
    ] as const) {
      const event = new Event(type, { bubbles: true });
      Object.defineProperty(
        event,
        type === "touchstart" ? "touches" : "changedTouches",
        { value: [{ clientX: x }] },
      );
      el.dispatchEvent(event);
    }
  });
  await expect(first).toHaveText(certificates[2].title);
});
