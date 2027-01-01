import { test, expect } from "@playwright/test";
import { links } from "../../src/data/portfolio";
test("preview, canonical URL and structured identity agree", async ({
  page,
  request,
}) => {
  await page.goto("/#contact");
  const base = await page.locator("link[rel=canonical]").getAttribute("href");
  const profile = JSON.parse(
    await page.locator('script[type="application/ld+json"]').innerText(),
  );
  expect(profile.mainEntity.url).toBe(base);
  expect(profile.mainEntity.sameAs).toContain(links.github);
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    "<loc>" + base + "</loc>",
  );
  expect(await (await request.get("/robots.txt")).text()).toContain(
    base + "sitemap.xml",
  );
  for (const selector of [
    'meta[property="og:image"]',
    'meta[name="twitter:image"]',
  ])
    await expect(page.locator(selector)).toHaveAttribute(
      "content",
      base + "portfolio.jpg",
    );
  expect(
    await page.evaluate(async () => {
      const image = new Image();
      image.src = "/portfolio.jpg";
      await image.decode();
      return [image.width, image.height];
    }),
  ).toEqual([1200, 630]);
});
test("contact works without clipboard permission", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.goto("/#contact");
  await expect(page.getByRole("link", { name: "Email me ↗" })).toHaveAttribute(
    "href",
    links.email,
  );
  await page.getByText("Copy email").click();
  await expect(page.locator("#contact [role=status]")).toContainText("Select");
  await page.getByText("Back to top").click();
  await expect(page.locator("#home h1")).toBeInViewport();
});
