import { test, expect } from "@playwright/test";
test("silent start, reduced motion, escape and session bypass", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const requests: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("/audio/")) requests.push(r.url());
  });
  await page.goto("/");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByText("Skip intro")).toBeInViewport();
  const frame = () =>
    page
      .locator("canvas")
      .evaluate((c) => (c as HTMLCanvasElement).toDataURL());
  await page.waitForFunction(
    () => document.querySelector("canvas")?.width !== 300,
  );
  const before = await frame();
  await page.mouse.move(215, 150);
  expect((await frame()) === before).toBeTruthy();
  await page.keyboard.press("Escape");
  await expect(page.locator("main")).toBeFocused();
  await page.reload();
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(requests).toEqual([]);
});
test("animated entrance, voice, music, mute and resume", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const canvas = page.locator("canvas");
  const first = await canvas.evaluate((c) =>
    (c as HTMLCanvasElement).toDataURL(),
  );
  await expect
    .poll(() =>
      canvas
        .evaluate((c) => (c as HTMLCanvasElement).toDataURL())
        .then((v) => v !== first),
    )
    .toBeTruthy();
  await page.getByText("Enter with sound").click();
  const music = page.getByRole("button", { name: "Background music" });
  await expect(music).toHaveAttribute("aria-pressed", "true");
  await expect
    .poll(() =>
      page
        .locator("audio")
        .evaluateAll(
          (nodes) =>
            nodes.filter((n) => (n as HTMLAudioElement).currentTime > 0).length,
        ),
    )
    .toBe(2);
  await music.click();
  await expect(music).toHaveAttribute("aria-pressed", "false");
  await music.click();
  await expect(music).toHaveAttribute("aria-pressed", "true");
});
test("deep links bypass intro and music failures are recoverable", async ({
  page,
}) => {
  await page.route("**/ambient.mp3", (r) => r.abort(), { times: 1 });
  await page.goto("/#projects");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByText("Sound off").click();
  await page.getByText("Retry music").click();
  await expect(page.getByText("Sound on")).toBeVisible();
});
