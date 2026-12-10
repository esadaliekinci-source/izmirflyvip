import test from "node:test";
import assert from "node:assert/strict";
import {
  breadcrumbNode,
  faqNode,
  homeGraph,
  type JsonLdNode,
} from "../src/lib/structured-data.ts";
import { getDictionary } from "../src/lib/i18n/index.ts";
import { siteConfig } from "../src/lib/config.ts";

function nodeBySuffix(
  nodes: JsonLdNode[],
  suffix: string,
): JsonLdNode | undefined {
  return nodes.find(
    (node) =>
      typeof node["@id"] === "string" &&
      (node["@id"] as string).endsWith(suffix),
  );
}

test("homeGraph exposes the expected typed nodes by @id", () => {
  const graph = homeGraph("tr", getDictionary("tr"))["@graph"] as JsonLdNode[];

  const organization = nodeBySuffix(graph, "/#organization");
  const business = nodeBySuffix(graph, "/#business");
  const service = nodeBySuffix(graph, "/#service");
  const website = nodeBySuffix(graph, "/#website");

  assert.ok(organization);
  assert.ok(business);
  assert.ok(service);
  assert.ok(website);

  assert.equal(organization["@type"], "Organization");
  assert.equal(business["@type"], "LocalBusiness");
  assert.equal(service["@type"], "TaxiService");
  assert.equal(website["@type"], "WebSite");
});

test("business node carries the configured NAP values", () => {
  const graph = homeGraph("tr", getDictionary("tr"))["@graph"] as JsonLdNode[];
  const business = nodeBySuffix(graph, "/#business");
  assert.ok(business);

  const address = business.address as Record<string, unknown>;
  assert.equal(address.streetAddress, siteConfig.streetAddress);
  assert.equal(address.addressLocality, siteConfig.locality);
  assert.equal(address.addressRegion, siteConfig.region);
  assert.equal(address.postalCode, siteConfig.postalCode);
  assert.equal(address.addressCountry, siteConfig.country);
  assert.equal(business.telephone, `+${siteConfig.whatsappNumber}`);
  assert.equal(business.email, siteConfig.email);

  assert.ok(String(address.streetAddress).length > 0);
  assert.ok(String(address.postalCode).length > 0);
});

test("homeGraph omits aggregateRating and priceRange", () => {
  const serialized = JSON.stringify(homeGraph("en", getDictionary("en")));
  assert.ok(!serialized.includes("aggregateRating"));
  assert.ok(!serialized.includes("priceRange"));
});

test("breadcrumbNode lists Home then the localized path", () => {
  const dict = getDictionary("en");
  const breadcrumb = breadcrumbNode("en", "/vehicles", "Vehicles");
  assert.equal(breadcrumb["@type"], "BreadcrumbList");

  const items = breadcrumb.itemListElement as JsonLdNode[];
  assert.equal(items.length, 2);
  assert.deepEqual(
    items.map((item) => item.position),
    [1, 2],
  );
  assert.equal(items[0].name, dict.nav.home);
  assert.equal(items[1].name, "Vehicles");

  assert.ok((items[0].item as string).endsWith("/en"));
  assert.ok((items[1].item as string).endsWith("/en/vehicles"));

  const rootOnly = breadcrumbNode("en", "/", "Home")
    .itemListElement as JsonLdNode[];
  assert.equal(rootOnly.length, 1);
});

test("faqNode exposes localized questions and answers", () => {
  const dict = getDictionary("de");
  const faq = faqNode(dict, "de");
  assert.equal(faq["@type"], "FAQPage");
  assert.equal(faq.inLanguage, "de");

  const questions = faq.mainEntity as JsonLdNode[];
  assert.ok(questions.length > 0);
  assert.equal(questions.length, dict.faq.items.length);

  for (const question of questions) {
    assert.equal(question["@type"], "Question");
    assert.ok(typeof question.name === "string" && question.name.length > 0);

    const answer = question.acceptedAnswer as JsonLdNode;
    assert.equal(answer["@type"], "Answer");
    assert.ok(typeof answer.text === "string" && answer.text.length > 0);
  }
});
