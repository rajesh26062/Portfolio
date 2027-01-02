import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../data/portfolioData";

const primaryRoutes = [
  ["/", /Rajesh\s*Chaudhary/],
  ["/work", /Completed missions/],
  ["/services", /QA & web development/],
  ["/about", /Rajesh Kishor/],
  ["/rajesh-talks", /Rajesh Talks/],
  ["/contact", /Let’s talk/],
] as const;

const caseRoutes = [
  "/work/facial-recognition-attendance-system",
  "/work/user-auth",
  "/work/product-catalog-service-proxy",
];

test("primary navigation reaches six pages with one main heading", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  for (const [route, heading] of primaryRoutes) {
    await nav.locator(`a[href="${route}"]`).click();
    await expect(page).toHaveURL(route);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
    await expect(nav.locator('a[aria-current="page"]')).toHaveAttribute("href", route);
  }
});

test("all three work cards reach evidence-linked case studies", async ({ page }) => {
  await page.goto("/work");
  for (const route of caseRoutes) {
    const card = page.locator("article.project-card").filter({ has: page.locator(`a[href="${route}"]`) });
    await expect(card).toHaveCount(1);
    await card.getByRole("link", { name: /Read case study/ }).click();
    await expect(page).toHaveURL(new RegExp(`${route}$`));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator('nav[aria-label="Primary navigation"] a[aria-current="page"]')).toHaveAttribute("href", "/work");
    await expect(page.getByRole("link", { name: "View source" })).toHaveAttribute("href", /github.com\/rajesh26062\//);
    const project = projects.find(item => route === "/work/" + item.slug)!;
    await expect(page.getByRole("link", { name: "View source" })).toHaveAttribute("href", project.repo);
    for (const link of project.evidence) {
      await expect(page.getByRole("link", { name: link.label })).toHaveAttribute("href", link.href);
    }
    if (project.visual) {
      await expect(page.locator(".case-visual a")).toHaveAttribute("href", project.visual.sourceHref);
      await page.locator(".case-visual img").evaluate(node => (node as HTMLImageElement).decode());
    }
    await expect(page.getByRole("heading", { name: "What this does not prove" })).toBeVisible();
    await page.getByRole("link", { name: "All projects" }).click();
  }
});

test("mobile menu is keyboard operable and no page overflows", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [route] of primaryRoutes) {
    await page.goto(route);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `horizontal overflow on ${route}`).toBe(false);
  }
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Close navigation" })).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute("aria-expanded", "false");
});

test("contact uses approved links and has no fake submission", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator('a[href^="mailto:"]')).toHaveAttribute("href", "mailto:rajeshkishorchaudhary26@gmail.com");
  await expect(page.getByText("rajeshtalks26@gmail.com")).toHaveCount(0);
  await expect(page.locator('.contact-card[href="https://github.com/rajesh26062"]')).toHaveAttribute("href", "https://github.com/rajesh26062");
  await expect(page.locator('.contact-card[href="https://www.linkedin.com/in/rajeshkchaudhary/"]')).toHaveCount(1);
  await expect(page.locator('.contact-card[href="https://www.upwork.com/freelancers/~01dbf59d17ce6f2c23"]')).toHaveCount(1);
  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.getByText(/message sent successfully/i)).toHaveCount(0);
  await page.goto("/rajesh-talks");
  await expect(page.locator('a[href^="mailto:"]')).toHaveAttribute("href", "mailto:rajeshtalks26@gmail.com");
  await expect(page.getByText("For brand collaborations only")).toBeVisible();
  await expect(page.getByText("rajeshkishorchaudhary26@gmail.com")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /Rajesh Talks on Instagram/ })).toHaveAttribute("href", "https://www.instagram.com/_rajeshtalks_/");
  await expect(page.getByRole("link", { name: /YouTube/ })).toHaveAttribute("href", "https://www.youtube.com/@rajeessshhhh");
  await expect(page.getByRole("link", { name: /Threads/ })).toHaveAttribute("href", "https://www.threads.com/@_rajeshtalks_");
});

test("header stays sticky and public project visuals load", async ({ page }) => {
  await page.goto("/work");
  await expect(page.locator("header.site-header")).toHaveCSS("position", "sticky");
  const images = page.locator("article.project-card img");
  await expect(images).toHaveCount(3);
  await expect(page.locator("header.site-header")).toHaveCSS("background-color", "rgb(10, 11, 21)");
  for (let index = 0; index < await images.count(); index += 1) {
    await images.nth(index).scrollIntoViewIfNeeded();
    await images.nth(index).evaluate(image => (image as HTMLImageElement).decode());
  }
});

test("all internal page links resolve locally", async ({ page, request }) => {
  const paths = [...primaryRoutes.map(([route]) => route), ...caseRoutes];
  const destinations = new Set<string>();
  for (const route of paths) {
    await page.goto(route);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href") ?? ""));
    hrefs.forEach((href) => destinations.add(href.split("#")[0]));
  }
  for (const href of destinations) {
    const response = await request.get(href);
    expect(response.status(), `broken internal link: ${href}`).toBe(200);
  }
});

test("pages pass automated accessibility scan", async ({ page }) => {
  for (const [route] of primaryRoutes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations, `axe violations on ${route}`).toEqual([]);
  }
  for (const route of caseRoutes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations, `axe violations on ${route}`).toEqual([]);
  }
});

test("reduced motion keeps all routes and the scanner static", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of [...caseRoutes, ...primaryRoutes.map(([route]) => route)].reverse()) {
    await page.goto(path);
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
    if (path === "/") {
      await expect(page.locator(".motion-toggle")).toBeHidden();
      await page.locator(".explore").click();
      await page.getByRole("button", { name: "Scan order" }).click();
      await expect(page.getByRole("status")).toContainText("Defect found");
    }
    expect(await page.evaluate(() => document.getAnimations().filter(a => a.playState === "running").length)).toBe(0);
  }
});

test("keyboard scanner, explanation, retest, reset, escape and focus return", async ({ page, browserName }) => {
  await page.goto("/");
  const open = page.locator(".explore");
  await open.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(page.locator(".exit")).toBeFocused();
  const action = dialog.locator(".scanner .button-primary");
  await expect(action).toBeVisible();
  // macOS WebKit uses Option+Tab for interactive controls with default keyboard settings.
  const tab = browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab";
  await page.keyboard.press(tab);
  await expect(dialog.locator(".station-list button").first()).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.locator("h3")).toHaveText("Evidence terminal");
  await page.keyboard.press("ArrowLeft");
  await expect(action).toBeVisible();
  for (let i = 0; i < 9; i++) await page.keyboard.press(tab);
  await expect(action).toBeFocused();
  await page.keyboard.press("Space");
  await expect(dialog.getByRole("status")).toContainText("Expected ₹800");
  await dialog.getByText("Read defect report").press("Enter");
  await expect(dialog.getByRole("link", { name: "Product Catalog" })).toHaveAttribute("href", caseRoutes[2]);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
  await action.press("Enter");
  await expect(dialog.getByRole("status")).toContainText("Retest passed in this simulation");
  await action.press("Enter");
  await expect(dialog.getByRole("status")).toContainText("Ready to inspect");
  await expect(action).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
});

test("six station markers, static control and five deep links", async ({ page }) => {
  await page.goto("/");
  await page.locator(".motion-toggle").click();
  await expect(page.locator(".world")).toHaveCSS("animation-name", "none");
  await page.locator(".world img").evaluateAll(imgs => Promise.all(imgs.map(img => (img as HTMLImageElement).decode())));
  const pins = page.locator(".lab > .scene .pin");
  await expect(pins).toHaveCount(6);
  for (let i = 0; i < 6; i++) {
    const pin = pins.nth(i);
    await pin.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.locator("h3")).toHaveText((await pin.getAttribute("aria-label"))!);
    if (i) await expect(dialog.locator(".station-detail a")).toHaveAttribute("href", primaryRoutes[i][0]);
    await dialog.locator(".exit").click();
    await expect(dialog).toBeHidden();
  }
  await page.locator(".explore").click();
  await page.locator(".station-list button").nth(1).click();
  await page.locator(".station-detail a").click();
  await expect(page).toHaveURL("/work");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("tablet and narrow phone scroll, noindex and overflow across all nine routes", async ({ page }) => {
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 780 });
    for (const route of [...primaryRoutes.map(([path]) => path), ...caseRoutes]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex.*nofollow/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), route + " at " + width).toBeLessThanOrEqual(0);
      await page.locator("footer").scrollIntoViewIfNeeded();
      await expect(page.locator("footer")).toBeInViewport();
    }
  }
});

test("touch visitor can inspect, retest, reset and leave", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, hasTouch: true, viewport: { width: 360, height: 740 } });
  await page.goto("/");
  for (const target of await page.locator(".pin, .explore, .hero .button").all()) {
    const box = await target.boundingBox();
    expect(Math.min(box!.width, box!.height)).toBeGreaterThanOrEqual(44);
  }
  await page.locator(".pin").first().tap();
  const dialog = page.getByRole("dialog");
  await dialog.getByText("Scan order").tap();
  await expect(dialog.getByRole("status")).toContainText("Defect found");
  await dialog.getByText("Fix & retest").tap();
  await dialog.getByRole("button", { name: "Reset" }).tap();
  await expect(dialog.getByRole("status")).toContainText("Ready");
  await dialog.locator(".exit").tap();
  await page.getByRole("button", { name: "Open navigation" }).tap();
  await page.locator(".mobile-nav").getByText("Work").tap();
  await expect(page).toHaveURL("/work");
  await page.close();
});

test("lab asset failure leaves the station list and CTAs available", async ({ page }) => {
  await page.route("**/lab.svg", route => route.abort());
  await page.goto("/");
  await expect(page.locator(".scene-fallback")).toBeVisible();
  await expect(page.getByRole("link", { name: "Hire Me" })).toHaveAttribute("href", "/contact");
  await page.locator(".explore").click();
  await expect(page.locator(".station-list button")).toHaveCount(6);
  await page.locator(".station-list button").last().click();
  await page.locator(".station-detail a").click();
  await expect(page).toHaveURL("/contact");
});

test("static HTML supports mobile browsing without scripts", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await page.goto("/");
  await expect(page.locator(".explore")).toBeHidden();
  await expect(page.locator(".desktop-nav a:visible")).toHaveCount(6);
  await page.getByRole("link", { name: "View Work" }).click();
  await expect(page).toHaveURL("/work");
  await expect(page.locator("article.project-card")).toHaveCount(3);
  await page.close();
});

test("synthetic order checks single and multiple units without submitting data", async ({ page }) => {
  const writes: string[] = [];
  page.on("request", r => { if (r.method() !== "GET") writes.push(r.method()); });
  await page.goto("/");
  await page.locator(".explore").click();
  const receipt = page.locator(".receipt");
  const quantity = page.getByRole("group", { name: "Quantity" });
  await quantity.getByText("1").click();
  await page.getByText("Scan order").click();
  await expect(page.getByRole("status")).toContainText("One hub costs ₹400");
  await expect(page.getByText("Read defect report")).toHaveCount(0);
  await quantity.getByText("3").click();
  await page.getByText("Scan order").click();
  await expect(page.getByRole("status")).toContainText("Expected ₹1200");
  await page.getByText("Fix & retest").click();
  await expect(receipt).toContainText("₹1200");
  await page.locator(".exit").click();
  await page.locator(".explore").click();
  await expect(page.getByRole("status")).toContainText("Ready to inspect");
  expect(writes).toEqual([]);
});

test("audit checks for the 404 title, Zencommerce role and Reel destinations", async ({ page }) => {
  const response = await page.goto("/missing-audit-page");
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle("Page not found | Rajesh Chaudhary");
  await page.goto("/about");
  await expect(page.getByText("BA + QA Product Lead + Partnerships Manager", { exact: true })).toBeVisible();
  await page.goto("/rajesh-talks");
  for (const [title, id] of [
    ["Colleagues ≠ Friends", "DUWHtK3iCSK"],
    ["Mental Peace >>> SALARY", "DXCvEd1iAYJ"],
    ["Self-Respect >>> Salary", "DV3whLZCCPV"],
  ]) {
    await expect(page.getByRole("link", { name: title })).toHaveAttribute("href", `https://www.instagram.com/reel/${id}/`);
  }
});
