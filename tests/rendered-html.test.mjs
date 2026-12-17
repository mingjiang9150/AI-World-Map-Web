import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { stripTypeScriptTypes } from "node:module";
import worker from "../dist/server/index.js";

// Node 22.13 supports stripTypeScriptTypes but may still require a flag to import .ts.
const data = await readFile(new URL("../content/history.ts", import.meta.url), "utf8");
const { eras, milestones, eraFor, searchHistory } = await import(
  "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(data)).toString("base64")
);
const ids = new Set(milestones.map(m => m.id));

async function render(path) {
  const response = await worker.fetch(
    new Request("https://example.org" + path, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  return (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

test("home timeline and Transformer article link to existing milestones", async () => {
  const home = await render("/");
  assert.match(home, /href="\/history"/);
  assert.match(home, /href="\/history#search"/);
  const links = [...home.matchAll(/href="\/history#([^"]+)"/g)].map(m => m[1]).filter(id => id !== "search");
  assert.deepEqual(links, ["dartmouth", "alexnet", "transformer", "chatgpt", "agent-teams"]);
  for (const id of links) assert.ok(ids.has(id), id);
  assert.match(await render("/concepts/transformer"), /href="\/history#transformer"/);
});

test("history renders an article and all era entrances on first load", async () => {
  const history = await render("/history");
  assert.match(history, /<title>AI 发展历史 · AI World Map<\/title>/);
  assert.match(history, /<h1>AI 发展历史<\/h1>/);
  assert.ok(history.includes(milestones[0].question));
  assert.ok(history.includes(milestones[0].source[1]));
  const sidebar = history.match(/<aside\b[^>]*>[\s\S]*?<\/aside>/)?.[0] ?? "";
  assert.match(sidebar, /搜索全部历史事件/);
  assert.match(sidebar, /网站导航/);
  assert.equal((sidebar.match(/aria-expanded="true"/g) ?? []).length, 1);
  assert.equal((sidebar.match(/aria-expanded="false"/g) ?? []).length, eras.length - 1);
  for (const event of milestones) assert.ok(sidebar.includes('href="#' + event.id + '"'), event.name);
  const article = history.match(/<article\b[^>]*>[\s\S]*?<\/article>/)?.[0] ?? "";
  const firstStory = milestones[0];
  for (const section of [...firstStory.story, firstStory.turn, ...firstStory.impact]) {
    assert.ok(article.includes(section));
  }
  for (const era of eras) {
    const first = milestones.find(event => eraFor(event) === era);
    assert.ok(first);
    assert.ok(history.includes(era.title));
    assert.ok(history.includes('href="#' + first.id + '"'));
  }
});

test("dates, sources, identifiers and related stories stay consistent", () => {
  assert.equal(ids.size, milestones.length);
  assert.equal(eras[0].start, milestones[0].year);
  for (const [i, event] of milestones.entries()) {
    assert.match(event.id, /^[a-z0-9-]+$/);
    assert.ok(!i || milestones[i-1].year <= event.year);
    assert.ok(event.question && event.turn && event.source[0]);
    assert.ok(event.story.length >= 2 && event.impact.length >= 1);
    assert.ok([...event.story, ...event.impact].every(p => typeof p === "string" && p.trim()));
    assert.equal(new URL(event.source[1]).protocol, "https:");
    assert.ok(ids.has(event.related));
    assert.notEqual(event.related, event.id);
    assert.ok(searchHistory(event.name).includes(event));
  }
});

test("search prefers names over mentions and accepts aliases and Chinese year notation", () => {
  assert.equal(searchHistory(" transformer ")[0].id, "transformer");
  assert.equal(searchHistory("gpt3")[0].id, "gpt-3");
  assert.deepEqual(searchHistory("２０２２年").map(m => m.id), ["react", "chatgpt"]);
  assert.equal(searchHistory("李飞飞")[0].id, "imagenet");
  assert.equal(searchHistory("LSTM")[0].id, "lstm");
  assert.equal(searchHistory("塑料椅")[0].id, "dartmouth");
  assert.equal(searchHistory("各自追查")[0].id, "agent-teams");
  assert.equal(searchHistory("一张图里")[0].id, "attention");
  assert.deepEqual(searchHistory("找不到的检索词"), []);
  assert.deepEqual(searchHistory(""), milestones);
});
