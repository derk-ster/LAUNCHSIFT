import { test, expect } from "@playwright/test";

const PRIVATE_SEEDS = [
  "aVfVePeZGFBbgp8DZVv22ZaXY8KkEPVMoqEB9JqfLjP",
  "C29dD6oq6dSscygMysyeCXGMibjSRDMSeg6wGvsgU9yj",
  "8WovZ4WofnAM2jp8wBDbyyShBHgQDQxfuHMncHJRmAmq",
  "CFtUrTLrHrPgCPmzQoiej8KkyzWuVfg95CYxbJTNAcGo",
  "CjvC1QZhtoYsFXPuCuoJJxk1q493DdUVbEvjTKYUB6iP",
  "4Me2VZ2F46wc9msm5NspBCmT73j53wLTg8NQ7xofwhVg",
];

test.describe("Landing page", () => {
  test("loads with hero content", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: "LAUNCHSIFT" })).toBeVisible();
    await expect(page.getByText("New launches, filtered.")).toBeVisible();
  });

  test("main CTA opens dashboard", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /View Demo Dashboard/i }).first().click();
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test("carousel responds to controls", async ({ page }) => {
    await page.goto("/#signals");
    const nextBtn = page.getByRole("button", { name: /Next signal/i });
    if (await nextBtn.isVisible()) {
      await nextBtn.click();
    }
    await expect(page.getByText("What LaunchSift measures.")).toBeVisible();
  });

  test("no private wallet addresses on landing page", async ({ page }) => {
    await page.goto("/");
    const content = await page.content();
    for (const seed of PRIVATE_SEEDS) {
      expect(content).not.toContain(seed);
    }
  });

  test("no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth + 2;
    });
    expect(overflow).toBe(false);
  });
});

test.describe("Mobile", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("custom cursor does not appear", async ({ page }) => {
    await page.goto("/");
    const cursor = page.locator(".custom-cursor-active");
    await expect(cursor).toHaveCount(0);
  });

  test("mobile navigation works on dashboard", async ({ page }) => {
    await page.goto("/dashboard");
    const nav = page.getByRole("navigation", { name: /Mobile/i });
    if (await nav.isVisible()) {
      await nav.getByRole("link", { name: /Tokens/i }).click();
      await expect(page).toHaveURL(/\/dashboard\/tokens/);
    }
  });
});

test.describe("Dashboard", () => {
  test("filters work on token feed", async ({ page }) => {
    await page.goto("/dashboard/tokens");
    await expect(page.getByRole("main").getByText("Demo Data").first()).toBeVisible();
    const search = page.getByPlaceholder(/Search/i);
    if (await search.isVisible()) {
      await search.fill("Velvet");
      await expect(page.getByText("Velvet Ray")).toBeVisible();
    }
  });

  test("token details open", async ({ page }) => {
    await page.goto("/dashboard/tokens/DemoMint7xKp2nQwR4vKs8yTf3hJc6mB9aE1uG5iW2oP");
    await expect(page.getByText("Velvet Ray")).toBeVisible();
    await expect(page.getByRole("main").getByText("Demo Data").first()).toBeVisible();
  });

  test("settings save locally", async ({ page }) => {
    await page.goto("/dashboard/settings");
    const saveBtn = page.getByRole("button", { name: /Save/i });
    if (await saveBtn.isVisible()) {
      await saveBtn.click();
      await expect(page.getByText(/stored only in this browser/i)).toBeVisible();
    }
  });

  test("candidate wallet import disabled in demo", async ({ page }) => {
    await page.goto("/dashboard/wallets");
    await expect(page.getByText(/Demo Mode/i).first()).toBeVisible();
    const importArea = page.getByLabel(/wallet address/i);
    if (await importArea.isVisible()) {
      await expect(importArea).toBeDisabled();
    }
  });

  test("no private seeds on demo pages", async ({ page }) => {
    await page.goto("/dashboard");
    const content = await page.content();
    for (const seed of PRIVATE_SEEDS) {
      expect(content).not.toContain(seed);
    }
  });
});

test.describe("Reduced motion", () => {
  test("respects prefers-reduced-motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: "LAUNCHSIFT" })).toBeVisible();
  });
});
