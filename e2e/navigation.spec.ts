import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { pages } from "./pages";

test.describe("routing", () => {
  test("redirects the root to Portuguese by default", async ({ browser }) => {
    const context = await browser.newContext({ locale: "pt-BR" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/pt$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await context.close();
  });

  test("redirects the root to English for English browsers", async ({ browser }) => {
    const context = await browser.newContext({ locale: "en-US" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
    await context.close();
  });

  test("shows the 404 page for unknown routes", async ({ page }) => {
    const response = await page.goto("/pt/nao-existe");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("returns 404 for an unknown project slug", async ({ page }) => {
    const response = await page.goto("/en/projects/does-not-exist");
    expect(response?.status()).toBe(404);
  });
});

test.describe("every page", () => {
  for (const path of pages) {
    test(`${path} renders without errors or horizontal overflow`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      page.on("pageerror", (e) => errors.push(e.message));

      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator("main#content")).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
});

test.describe("language", () => {
  test("switches language, keeps the route and remembers the choice", async ({ page }) => {
    await page.goto("/pt/projects");
    const switcher = page.getByRole("link", { name: /Mudar idioma para English/ });
    // On mobile the switcher lives inside the menu.
    if (!(await switcher.isVisible()))
      await page.getByRole("button", { name: "Abrir menu" }).click();
    await page.getByRole("link", { name: /Mudar idioma para English/ }).click();
    await expect(page).toHaveURL(/\/en\/projects$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });
});

test.describe("theme", () => {
  test("toggles the theme and keeps it after reload", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/en");
    const html = page.locator("html");
    await expect(html).not.toHaveClass(/dark/);

    const toggle = page.getByRole("button", { name: "Switch to dark theme" });
    if (!(await toggle.isVisible())) await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("button", { name: "Switch to dark theme" }).click();
    await expect(html).toHaveClass(/dark/);

    await page.reload();
    await expect(html).toHaveClass(/dark/);
  });

  test("applies the saved theme before hydration (no flash)", async ({ page, request }) => {
    // The inline theme script must stay executable in the server HTML.
    const html = await (await request.get("/en")).text();
    expect(html).not.toMatch(/<script[^>]*type="text\/plain"/);

    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/en", { waitUntil: "commit" });
    await page.waitForFunction(() => document.body !== null);
    await expect(page.locator("html")).toHaveClass(/dark/);
  });
});

test.describe("keyboard", () => {
  test("skip link moves focus to the main content", async ({ page }) => {
    await page.goto("/en");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#content$/);
  });

  test("mobile menu closes with Escape and returns focus", async ({ page, isMobile }) => {
    test.skip(!isMobile, "The menu button only exists on small screens");
    await page.goto("/en");
    const open = page.getByRole("button", { name: "Open menu" });
    await open.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(open).toBeFocused();
  });
});

test.describe("SEO", () => {
  test("pages declare canonical and hreflang alternates", async ({ page }) => {
    await page.goto("/en/projects/taskmind-logistics");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://lailsonroodrigues.dev/en/projects/taskmind-logistics",
    );
    await expect(page.locator('link[rel="alternate"][hreflang="pt-BR"]')).toHaveAttribute(
      "href",
      "https://lailsonroodrigues.dev/pt/projects/taskmind-logistics",
    );
  });

  for (const path of [
    "/pt",
    "/en/projects",
    "/pt/lab",
    "/en/projects/nutria",
    "/pt/lab/little-universe",
  ]) {
    test(`${path} has a working Open Graph image`, async ({ page, request }) => {
      await page.goto(path);
      const image = await page.locator('meta[property="og:image"]').getAttribute("content");
      expect(image).toMatch(/^https:\/\/lailsonroodrigues\.dev\//);
      const local = new URL(image!).pathname;
      // `next start` is lenient; Vercel follows the routes manifest strictly. The image URL must
      // match a registered image route, not fall through to the [...rest] catch-all.
      const manifest = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8")) as {
        dynamicRoutes: { page: string; regex: string }[];
      };
      const route = manifest.dynamicRoutes.find((r) => new RegExp(r.regex).test(local));
      expect(route?.page, local).toContain("opengraph-image");
      const response = await request.get(local);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toBe("image/png");
      await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", /\S/);
    });
  }

  test("robots.txt allows crawling and points to the sitemap", async ({ request }) => {
    const body = await (await request.get("/robots.txt")).text();
    expect(body).toContain("Allow: /");
    expect(body).toContain("Sitemap: https://lailsonroodrigues.dev/sitemap.xml");
  });

  test("sitemap lists every page in both languages", async ({ request }) => {
    const body = await (await request.get("/sitemap.xml")).text();
    for (const path of pages)
      expect(body).toContain(`<loc>https://lailsonroodrigues.dev${path}</loc>`);
    expect(body).toContain('hreflang="pt-BR"');
  });

  test("home page has Person structured data without contact details", async ({ page }) => {
    await page.goto("/en");
    const json = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(json!);
    expect(data["@type"]).toBe("Person");
    expect(data.name).toBe("Lailson Rodrigues");
    expect(json).not.toMatch(/@gmail|telephone|email/i);
  });
});

test.describe("security", () => {
  test("sends baseline security headers", async ({ request }) => {
    const headers = (await request.get("/pt")).headers();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("SAMEORIGIN");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  test("the Little Universe demo still loads in its sandboxed iframe", async ({ page }) => {
    await page.goto("/en/lab/little-universe");
    const frame = page.frameLocator("iframe");
    await expect(frame.locator("canvas").first()).toBeAttached({ timeout: 15_000 });
  });
});
