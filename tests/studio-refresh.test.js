const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ejs = require("ejs");
const { buildPortfolioCatalog } = require("../data/portfolioCatalog");

const root = path.join(__dirname, "..");
const render = (name) => ejs.renderFile(path.join(root, "views", name + ".ejs"), {
  ...buildPortfolioCatalog(require("../data/apps")), categories: [],
});

test("homepage keeps SEO and adds product navigation, dated metrics and inquiry CTA", async () => {
  const html = await render("index");
  assert.match(html, /<title>Custom Software Development Canada/);
  assert.match(html, /id="products"/);
  assert.match(html, /261,557/);
  assert.match(html, /December 2026/);
  assert.match(html, /href="\/submit" class="contact primary-cta"/);
  assert.match(html, /data-analytics="product_outbound_click"/);
  assert.match(html, /id="usp-spotlight"/);
  assert.match(html, /\/application-architect/);
  assert.match(html, /\/experience-intelligence/);
});

test("journal renders all three development notes and preserves previous article", async () => {
  const html = await render("engineeringJournal");
  for (const id of ["prospector-case-study", "brush-time-stories", "aurora-vault", "application-intelligence-explained"]) {
    assert.ok(html.includes('id="' + id + '"'), id);
  }
});

test("conversion listener sends only allowlisted event and non-form fields", () => {
  let handler;
  const calls = [];
  const context = {
    document: { addEventListener: (_, callback) => { handler = callback; } },
    window: { gtag: (...args) => calls.push(args) },
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, "public/js/conversions.js"), "utf8"), context);
  const click = (dataset) => handler({ target: { closest: () => ({ dataset }) } });
  click({ analytics: "invalid", placement: "hero" });
  click({ analytics: "product_outbound_click", placement: "spotlight", product: "prospector", email: "private@example.com" });
  assert.equal(calls.length, 1);
  assert.equal(calls[0][1], "product_outbound_click");
  assert.equal(JSON.stringify(calls[0][2]), '{"placement":"spotlight","product":"prospector"}');
});

test("successful form response sends a lead, failed response does not", async () => {
  const html = await render("submit");
  const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
  for (const ok of [true, false]) {
    let handler, request;
    const calls = [];
    const button = { disabled: false };
    const form = { addEventListener: (_, callback) => { handler = callback; }, querySelector: () => button };
    const location = { href: "/submit" };
    const context = {
      document: { getElementById: () => form },
      FormData: class { entries() { return [["email", "private@example.com"]]; } },
      fetch: async (url) => { request = url; return { ok, json: async () => ({ error: "test error" }) }; },
      window: {
        location,
        setTimeout: () => {},
        gtag: (...args) => { calls.push(args); args[2].event_callback(); },
      },
      alert: () => {},
      console,
    };
    vm.runInNewContext(script, context);
    await handler({ preventDefault: () => {} });
    assert.equal(request, "/api/submit");
    assert.equal(calls.length, ok ? 1 : 0);
    assert.equal(location.href, ok ? "/thank-you" : "/submit");
    if (ok) {
      assert.equal(calls[0][1], "generate_lead");
      assert.ok(!JSON.stringify(calls).includes("private@example.com"));
    } else {
      assert.equal(button.disabled, false);
    }
  }
});
