import { test, expect, type Page } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

const SECTIONS = ["services", "about", "reviews", "contact"]

async function openHome(page: Page) {
  await page.goto("/")
  await expect(page.locator("h1")).toBeVisible()
}

async function noSidewaysScroll(page: Page) {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }))
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1)
}

test("the front page loads with the heading and no console errors", async ({ page }) => {
  const errors: string[] = []
  page.on("console", msg => {
    // Only count errors from our own page; analytics and the like are third parties
    const from = msg.location().url
    if (msg.type() === "error" && (!from || from.startsWith("http://localhost"))) errors.push(msg.text())
  })
  page.on("pageerror", err => errors.push(err.message))
  await page.goto("/")
  await expect(page.locator("h1")).toContainText("Tree & Landscape")
  await expect(page).toHaveTitle("Branch Out Landscape & Trees")
  await page.waitForLoadState("networkidle")
  expect(errors).toEqual([])
})

test("the call links and the email link are correct", async ({ page }) => {
  await openHome(page)
  const calls = page.locator('a[href="tel:2544242553"]')
  expect(await calls.count()).toBeGreaterThanOrEqual(3)
  await expect(page.locator('a[href="mailto:zach@boltscape.com"]')).toBeVisible()
  await expect(page.getByRole("link", { name: "Call Now to Get a Free Quote" })).toHaveAttribute(
    "href",
    "tel:2544242553",
  )
})

test("the credit link opens in a new tab", async ({ page }) => {
  await openHome(page)
  const credit = page.getByRole("link", { name: "Garrett Polinsky" })
  await expect(credit).toHaveAttribute("href", "https://geelinsky.com")
  await expect(credit).toHaveAttribute("target", "_blank")
  await expect(credit).toHaveAttribute("rel", /noopener/)
})

test("the page does not scroll sideways", async ({ page }) => {
  await openHome(page)
  await noSidewaysScroll(page)
})

for (const width of [320, 360]) {
  test(`no sideways scroll at ${width}px wide`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 })
    await openHome(page)
    await noSidewaysScroll(page)
    // The contact cards used to be wider than the screen and get cut off at this size
    for (const card of await page.locator("#contact .rounded-3xl").all()) {
      const box = (await card.boundingBox())!
      expect(box.x).toBeGreaterThanOrEqual(0)
      expect(box.x + box.width).toBeLessThanOrEqual(width + 1)
    }
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible()
    await expect(page.getByRole("link", { name: /^Call \(254\)/ })).toBeVisible()
  })
}

test("the logo goes to the plain address with no #top", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await openHome(page)
  await page.locator("#contact").scrollIntoViewIfNeeded()
  await page
    .locator("header")
    .getByRole("link", { name: /Branch Out Landscape/ })
    .click()
  await expect(page).toHaveURL(/\/$/)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5)
  expect(page.url()).not.toContain("#")
})

test("section links put the section in the address and scroll there", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await openHome(page)
  const nav = page.getByRole("navigation", { name: "Main" })
  for (const id of SECTIONS) {
    await nav.locator(`a[href="#${id}"]`).click()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect
      .poll(async () => Math.abs(await page.locator(`#${id}`).evaluate(el => el.getBoundingClientRect().top)))
      .toBeLessThan(80)
  }
})

test("the phone menu opens, lists the sections and a call button, and jumps to a section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await openHome(page)
  await page.getByRole("button", { name: "Open menu" }).click()
  const menu = page.getByRole("dialog")
  await expect(menu).toBeVisible()
  const links = menu.getByRole("navigation", { name: "Page sections" }).getByRole("link")
  await expect(links).toHaveText(["Services", "Why BOLT", "Reviews", "Contact"])
  await expect(menu.getByRole("link", { name: "(254) 424-2553" })).toHaveAttribute("href", "tel:2544242553")
  await links.nth(2).click()
  await expect(menu).toBeHidden()
  await expect(page).toHaveURL(/#reviews$/)
  await expect
    .poll(async () => Math.abs(await page.locator("#reviews").evaluate(el => el.getBoundingClientRect().top)))
    .toBeLessThan(80)
})

test.describe("the header phone number", () => {
  test("shows in full from 1280px up", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await openHome(page)
    const header = page.locator("header")
    await expect(header.getByRole("link", { name: "(254) 424-2553" })).toBeVisible()
    await expect(header.getByRole("link", { name: "Call (254) 424-2553" })).toBeHidden()
  })

  for (const width of [1279, 1023, 900, 768, 640, 390]) {
    test(`is an icon button at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await openHome(page)
      const header = page.locator("header")
      await expect(header.getByText("(254) 424-2553")).toBeHidden()
      const icon = header.getByRole("link", { name: "Call (254) 424-2553" })
      await expect(icon).toBeVisible()
      const box = (await icon.boundingBox())!
      expect(box.width).toBeLessThan(48)
      expect(box.height).toBeLessThan(48)
      await noSidewaysScroll(page)
    })
  }
})

// 2026-12-14 is a Monday, 2026-12-19 a Saturday and 2026-12-20 a Sunday
for (const [day, date, label, others] of [
  ["Monday", "2026-12-14T12:00:00", "Monday - Friday", ["Saturday", "Sunday"]],
  ["Saturday", "2026-12-19T12:00:00", "Saturday", ["Monday - Friday", "Sunday"]],
  ["Sunday", "2026-12-20T12:00:00", "Sunday", ["Monday - Friday", "Saturday"]],
] as const) {
  test(`the business hours card highlights today on a ${day}`, async ({ page }) => {
    await page.clock.install({ time: new Date(date) })
    await openHome(page)
    const row = (name: string) => page.locator("#contact div.rounded-2xl").filter({ hasText: name })
    await expect(row(label).getByText("Today", { exact: true })).toBeVisible()
    await expect(page.getByText("Today", { exact: true })).toHaveCount(1)
    for (const other of others) await expect(row(other).getByText("Today", { exact: true })).toHaveCount(0)
  })
}

for (const mode of ["light", "dark"]) {
  test(`no accessibility violations in ${mode} mode`, async ({ page }) => {
    await page.addInitScript(m => localStorage.setItem("color", m), mode)
    await openHome(page)
    await expect(page.locator("html")).toHaveClass(mode === "dark" ? /dark/ : /^(?!.*dark)/)
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations.map(v => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([])
  })
}

test("the theme defaults to dark when nothing is saved", async ({ page }) => {
  await openHome(page)
  await expect(page.locator("html")).toHaveClass(/dark/)
})

test("search, sharing and icon files are served with the right type", async ({ request }) => {
  for (const [path, type] of [
    ["/robots.txt", /text\/plain/],
    ["/sitemap.xml", /xml/],
    ["/favicon.ico", /icon|image/],
    ["/apple-touch-icon-180x180.png", /image\/png/],
    ["/tree-tile.png", /image\/png/],
    ["/og-preview.jpg", /image\/jpeg/],
  ] as const) {
    const res = await request.get(path)
    expect(res.status(), path).toBe(200)
    expect(res.headers()["content-type"], path).toMatch(type)
  }
  const robots = await (await request.get("/robots.txt")).text()
  expect(robots).toContain("Sitemap: https://boltscape.com/sitemap.xml")
  const sitemap = await (await request.get("/sitemap.xml")).text()
  expect(sitemap).toContain("<loc>https://boltscape.com/</loc>")
})

test("the page carries the canonical link and structured data", async ({ page }) => {
  await openHome(page)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://boltscape.com/")
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://boltscape.com/og-preview.jpg",
  )
  const json = await page.locator('script[type="application/ld+json"]').textContent()
  const data = JSON.parse(json!)
  expect(data["@type"]).toBe("LocalBusiness")
  expect(data.name).toBe("Branch Out Landscape & Trees")
  expect(data.telephone).toBe("+1-254-424-2553")
  expect(data.email).toBe("zach@boltscape.com")
  expect(data.image).toBe("https://boltscape.com/og-preview.jpg")
})

test("the front page does not download the component showcase code", async ({ page }) => {
  const scripts: string[] = []
  page.on("response", res => {
    if (res.url().endsWith(".js")) scripts.push(res.url().split("/").pop()!)
  })
  await openHome(page)
  await page.waitForLoadState("networkidle")
  expect(scripts.length).toBeGreaterThan(0)
  expect(scripts.filter(name => /^ComponentShowcase/.test(name))).toEqual([])
})

test("the component showcase page still loads on its own address", async ({ page }) => {
  await page.goto("/component-showcase")
  await expect(page.locator("body")).not.toBeEmpty()
  await expect
    .poll(() =>
      page
        .locator("#root")
        .innerText()
        .then(t => t.length),
    )
    .toBeGreaterThan(50)
})

test("the tractor photo offers several sizes", async ({ page }) => {
  await openHome(page)
  const img = page.locator('img[alt^="BOLT team member"]')
  expect(await img.getAttribute("srcset")).toMatch(/400w.*600w.*800w.*1200w/s)
})

test("an unknown address does not break the page", async ({ page }) => {
  await page.goto("/nope")
  await expect(page.locator("#root")).not.toBeEmpty()
})
