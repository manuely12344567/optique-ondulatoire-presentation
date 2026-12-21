import { test, expect } from "@playwright/test";
import { slides, team } from "../src/deck";
const url = "http://localhost:4173/";
test("parcours complet et affichage", async ({ page }) => {
  test.setTimeout(90000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await page.getByText("Démarrer la présentation").click();
  for (const m of team) {
    await expect(page.locator("h2")).toHaveText(m.name);
    await expect(page.locator(".eyebrow")).toHaveText(m.major);
    await expect(page.locator("strong")).toHaveText(m.first);
    await page.keyboard.press("ArrowRight");
  }
  await expect(page.locator(".portrait")).toHaveCount(8);
  for (const [width, height] of [
    [1366, 768],
    [1024, 768],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.keyboard.press("Home");
    for (const [i, s] of slides.entries()) {
      await expect(page.locator("main")).toHaveClass(
        new RegExp(s.kind + "-page"),
      );
      const overlap = await page.evaluate(() => {
        const content = document
            .querySelector("section")!
            .firstElementChild!.getBoundingClientRect(),
          foot = document.querySelector("footer")!.getBoundingClientRect(),
          top = document.querySelector("header")!.getBoundingClientRect();
        return Math.round(
          Math.max(
            content.bottom - foot.top,
            top.bottom - content.top,
            content.right - innerWidth,
          ),
        );
      });
      if (overlap > 2) errors.push(`${width} ${s.kind} ${overlap}`);
      if (i < slides.length - 1) await page.keyboard.press("ArrowRight");
    }
  }
  expect(errors).toEqual([]);
});
test("chronologie, pause, sommaire et plein écran", async ({ page }) => {
  test.setTimeout(45000);
  await page.goto(url + "#10");
  await page.locator(".counter").waitFor();
  await page.keyboard.press("Space");
  await page.waitForTimeout(500);
  await expect(page.locator("main")).toHaveClass(/paused/);
  await page.keyboard.press("Space");
  await expect(page.locator(".counter")).toHaveText("3");
  const t = Date.now();
  for (const n of ["2", "1"])
    await expect(page.locator(".counter")).toHaveText(n);
  await page.locator(".cover").waitFor();
  expect(Math.abs(Date.now() - t - 3000)).toBeLessThan(500);
  await page.keyboard.press("s");
  await page.getByText("Les trois intervenants").click();
  await expect(page.locator(".portrait")).toHaveCount(3);
  await expect(page.locator("article")).toBeVisible({ timeout: 6000 });
  for (const i of [19, 33]) {
    await page.goto(url + "#" + i);
    await expect(page.locator(".relay")).toBeVisible();
    await expect(page.locator("article")).toBeVisible({ timeout: 6000 });
    await page.keyboard.press("ArrowLeft");
    await expect(page.locator(".relay")).toBeVisible();
  }
  await page.getByTitle("Plein écran").click();
  await expect(page.getByTitle("Quitter le plein écran")).toBeVisible();
  await page.keyboard.press("f");
  await expect(page.getByTitle("Plein écran")).toBeVisible();
});
test("reconnaissance et réutilisation des portraits, sans photos réelles", async ({
  page,
}) => {
  await page.route("**/portraits/*", (route) => {
    const path = route.request().url();
    const match = team.some((m, i) =>
      path.endsWith(m.file + "." + ["jpg", "png", "webp", "jpeg"][i % 4]),
    );
    return match
      ? route.fulfill({ path: "public/assets/illustrations/fente.jpg" })
      : route.fulfill({ status: 404 });
  });
  await page.goto(url + "#10");
  await expect(page.locator(".portrait img")).toHaveCount(8);
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(".portrait img")).toHaveAttribute(
    "alt",
    team[7].full,
  );
});
