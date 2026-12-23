// After npx playwright install chromium, run BASE_URL=<running site URL> npx playwright test.
import { test, expect, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";

const filename = "Oluwaseun_Jephthah_CV.docx";
test.use({ baseURL: process.env.BASE_URL || "http://localhost:3000", reducedMotion: "reduce", hasTouch: true });

async function checkDownload(page: Page, activate: () => Promise<void>) {
  const [download] = await Promise.all([page.waitForEvent("download"), activate()]);
  expect(download.suggestedFilename()).toBe(filename);
  expect(await readFile(await download.path())).toEqual(await readFile(`public/${filename}`));
}

test("keyboard download keeps the page open and Escape resets feedback", async ({ page }) => {
  await page.goto("/");
  const cv = page.getByRole("button", { name: "CV", exact: true });
  await cv.press("Enter");
  await page.keyboard.press("Tab");
  const view = page.getByRole("link", { name: /View CV/ });
  await expect(view).toBeFocused();
  await expect(view).toHaveAttribute("target", "_blank");
  await expect(view).toHaveAttribute("href", "/Oluwaseun_Jephthah_CV.pdf");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /Download CV/ })).toBeFocused();
  await checkDownload(page, () => page.keyboard.press("Enter"));
  await expect(page.locator("header [role=status]")).toContainText("Download requested");
  await expect(page).toHaveURL("/");
  await page.keyboard.press("Escape");
  await expect(cv).toBeFocused();
  await cv.click();
  await expect(page.locator("header [role=status]")).toBeEmpty();
});

test("touch download works on a nested page at a narrow width", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/projects/estately/");
  await page.getByRole("button", { name: "CV", exact: true }).tap();
  await checkDownload(page, () => page.getByRole("link", { name: /Download CV/ }).tap());
  await expect(page.locator("header [role=status]")).toBeInViewport({ ratio: 1 });
});

test("a preview without download permission offers a working standalone retry", async ({ page }) => {
  await page.route("**/embedded-preview", route => route.fulfill({
    contentType: "text/html",
    body: '<iframe src="/" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" width="390" height="600"></iframe>',
  }));
  await page.goto("/embedded-preview");
  const preview = page.frameLocator("iframe");
  await preview.getByRole("button", { name: "CV", exact: true }).click();
  await preview.getByRole("link", { name: /Download CV/ }).click();
  const retry = preview.getByRole("link", { name: /^open.*new tab/i });
  await expect(retry).toBeVisible();
  const [standalone] = await Promise.all([page.waitForEvent("popup"), retry.click()]);
  await standalone.getByRole("button", { name: "CV", exact: true }).click();
  await checkDownload(standalone, () => standalone.getByRole("link", { name: /Download CV/ }).click());
});
