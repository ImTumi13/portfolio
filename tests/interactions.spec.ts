import { expect, test } from "@playwright/test";

test.use({ baseURL: process.env.BASE_URL || "http://localhost:3000" });

test.beforeEach(async ({ page, javaScriptEnabled }) => {
  await page.goto("/");
  if (javaScriptEnabled) await expect(page.locator(".ink-trail path[d]")).toBeAttached();
});

test("keyboard navigation shows focus and leaves the CV menu dismissible", async ({ page }) => {
  await page.locator(".signature").focus();
  await page.keyboard.press("Tab");
  const about = page.locator('#main-nav [href="#about"]');
  await expect(about).toBeFocused();
  await expect(about).toHaveCSS("outline-style", "solid");
  await expect(about.locator(".scribble")).toHaveCSS("clip-path", "inset(0px)");

  const cv = page.getByRole("button", { name: "CV", exact: true });
  await cv.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /View CV/ })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#cv-links")).toBeHidden();
  await expect(cv).toBeFocused();

  const name = page.getByLabel("My name");
  await name.focus();
  await expect(name).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("My email")).toBeFocused();
});

test("cards settle once, respond to hover and stay still with reduced motion", async ({ page }) => {
  const card = page.locator(".project-card").first();
  await card.evaluate(el => {
    el.addEventListener("animationstart", event => {
      if (event.target === el) el.dataset.starts = String(Number(el.dataset.starts || 0) + 1);
    });
    el.scrollIntoView({ block: "center", behavior: "instant" });
  });
  await expect(card).toHaveAttribute("data-starts", "1");
  await card.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
  const resting = await card.evaluate(el => getComputedStyle(el).transform);
  await card.hover();
  await expect(card).not.toHaveCSS("transform", resting);
  await page.mouse.move(0, 0);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(card).not.toBeInViewport();
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveCSS("transform", resting);
  await expect(card).toHaveAttribute("data-starts", "1");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await card.hover();
  await expect(card).toHaveCSS("transform", resting);
  await expect(card).toHaveCSS("transition-duration", "0s");
  await expect(card).toHaveCSS("opacity", "1");
  await expect(card).not.toHaveAttribute("data-revealed");
  await page.getByRole("button", { name: "CV", exact: true }).click();
  await expect(page.locator("#cv-links")).toHaveCSS("animation-name", "none");

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(card).not.toBeInViewport();
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveCSS("animation-name", "none");
});

test.describe("static rendering", () => {
  test.use({ javaScriptEnabled: false });

  test("project links are visible without JavaScript", async ({ page }) => {
    const card = page.locator(".project-card").first();
    await card.focus();
    await expect(card).toBeFocused();
    await expect(card).toHaveCSS("opacity", "1");
    await expect(card).toHaveCSS("animation-name", "none");
  });
});

test.describe("touch", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test("mobile menu closes on navigation and work opens on the first tap", async ({ page }) => {
    await page.getByRole("button", { name: "Open menu" }).tap();
    const menu = page.locator("#main-nav");
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: "Work" }).tap();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#work$/);
    const card = page.locator(".project-card").first();
    await expect(card).toBeInViewport();
    const href = await card.getAttribute("href");
    await card.tap();
    await expect(page).toHaveURL(href!);
  });
});

test("the pen changes ink, draws the tools rail and retraces its stroke on scroll up", async ({ page }) => {
  const pen = page.locator(".pen");
  const wave = page.locator(".ink-wave");
  const trail = page.locator(".ink-trail path");
  const offset = () => trail.evaluate(el => parseFloat((el as SVGPathElement).style.strokeDashoffset));
  const jump = (selector: string) => page.locator(selector).evaluate(el =>
    el.scrollIntoView({ behavior: "instant", block: "start" }));

  await jump("#work");
  await expect(wave).toHaveCSS("animation-play-state", "running");
  await expect(pen).toHaveClass(/in-ink/);
  const atWork = await offset();

  await jump(".tools");
  await expect(pen).not.toHaveClass(/in-ink/);
  await expect(wave).toHaveCSS("animation-play-state", "paused");
  await expect.poll(offset).toBeLessThan(atWork);
  await expect.poll(() => trail.evaluate(el => {
    const path = el as SVGPathElement;
    const end = path.getPointAtLength(path.getTotalLength() - parseFloat(path.style.strokeDashoffset));
    return end.y + path.ownerSVGElement!.getBoundingClientRect().top - document.querySelector(".tools")!.getBoundingClientRect().top;
  })).toBeGreaterThan(0);

  await jump("#work");
  await expect(pen).toHaveClass(/in-ink/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(wave).toHaveCSS("animation-name", "none");
  await expect(pen).not.toHaveClass(/in-ink/);
  const still = await offset();
  await jump("#tools");
  await expect.poll(offset).toBe(still);
  await expect(page.locator(".ink-drips")).toHaveCSS("transform", "none");
  expect(await page.locator(".tools").evaluate(el => getComputedStyle(el, "::before").display)).not.toBe("none");
});

test("Selected Work scrolls, pauses in place, resumes and stops for keyboard browsing", async ({ page }) => {
  const row = page.locator(".gallery");
  const position = () => row.evaluate(el => el.getBoundingClientRect().x);
  const playback = page.locator(".work-playback");
  await page.locator("#work").evaluate(el => el.scrollIntoView({ behavior: "instant" }));
  await expect(playback).toHaveAccessibleName("Pause automatic scrolling");
  const start = await position();
  await expect.poll(position).toBeLessThan(start - 8);
  await playback.click();
  await expect(playback).toHaveAccessibleName("Resume automatic scrolling");
  const paused = await position();
  await page.waitForTimeout(350);
  expect(await position()).toBeCloseTo(paused, 0);
  await playback.press("Space");
  await expect.poll(position).toBeLessThan(paused - 8);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Next project" })).toBeFocused();
  const cards = await page.locator(".project-card").all();
  for (const card of cards) {
    await page.keyboard.press("Tab");
    await expect(card).toBeFocused();
    await expect(card).toBeInViewport({ ratio: .95 });
  }
  await expect(playback).toHaveAccessibleName("Resume automatic scrolling");
});

test.describe("manual project browsing", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: "reduce" });

  test("reduced motion starts paused and the mobile controls wrap both ways", async ({ page }) => {
    await page.locator("#work").evaluate(el => el.scrollIntoView({ behavior: "instant" }));
    const cards = page.locator(".project-card");
    await expect(page.locator(".work-playback")).toHaveAccessibleName("Resume automatic scrolling");
    await expect(cards.first()).toBeInViewport({ ratio: .95 });
    await page.getByRole("button", { name: "Previous project" }).tap();
    await expect(cards.last()).toBeInViewport({ ratio: .95 });
    await page.getByRole("button", { name: "Next project" }).tap();
    await expect(cards.first()).toBeInViewport({ ratio: .95 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });
});
