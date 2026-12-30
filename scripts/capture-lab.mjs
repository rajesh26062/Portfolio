import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const [label, port] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(label ?? "") || !/^\d+$/.test(port ?? "")) {
  throw new Error("Supply a new capture folder name and a loopback port");
}
const dir = "docs/preview/" + label;
await mkdir(dir); // Deliberately fail if a baseline with this name already exists.
const browser = await chromium.launch({ channel: "chromium", args: ["--disable-gpu"] });
const url = "http://127.0.0.1:" + port;
const samples = [];
try {
  for (const [size, width, height] of [["desktop",1440,900],["mobile",390,844]]) {
    for (const route of ["home","work","services","about","rajesh-talks","contact"]) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
      const response = await page.goto(url + "/" + (route === "home" ? "" : route));
      if (response.status() !== 200) throw Error("Bad status on " + route);
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => Promise.all(Array.from(document.images, img => {
        img.loading = "eager";
        return img.decode();
      })));
      await page.screenshot({ path: dir + "/" + route + "-" + size + ".png", fullPage: true });
      await page.close();
    }
  }
  for (let i = 0; i < 5; i++) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(url + "/");
    await page.waitForTimeout(1800);
    samples.push(await page.evaluate(() => {
      const [navigation] = performance.getEntriesByType("navigation");
      const resources = performance.getEntriesByType("resource");
      const bytes = ext => resources.filter(r => new URL(r.name).pathname.endsWith(ext))
        .reduce((sum, r) => sum + r.encodedBodySize, 0);
      return {
        html: navigation.encodedBodySize, js: bytes(".js"), css: bytes(".css"),
        svg: bytes(".svg"), fonts: bytes(".woff2"), png: bytes(".png"),
        fcpMs: performance.getEntriesByName("first-contentful-paint")[0]?.startTime,
        loadMs: navigation.loadEventEnd,
      };
    }));
    await page.close();
  }
  await writeFile(dir + "/performance.json", JSON.stringify(samples, null, 2) + "\n", { flag: "wx" });
  console.log(dir, browser.version(), samples);
} finally {
  await browser.close();
}
