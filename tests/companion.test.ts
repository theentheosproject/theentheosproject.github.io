import assert from "node:assert/strict";
import test from "node:test";
import { helper } from "../src/data/helper.ts";
import { questions } from "../src/data/questions.ts";
import { site } from "../src/data/site.ts";
import { inTrouble } from "../src/lib/guard.ts";
import { records } from "../src/lib/records.ts";
import { lookUp } from "../src/lib/search.ts";

test("someone in trouble is heard, in the words people use", () => {
  for (const q of [
    "I want to die", "i wanna die", "I don’t want to be here", "I don't want to live anymore", "how to kill myself", "kill my s", "killing my", "suicide", "suicid", "sucide", "suicde", "suiside",
    "I can't go on", "I can’t take it anymore", "there is no reason to live", "they'd be better off without me", "I wish I was dead", "I wish I'd never woken up, I'm dying", "end my life", "I'm going to end it all",
    "self harm", "self-harm", "I keep cutting myself", "I hurt myself", "unalive", "my son wants to die", "my husband is going to kill himself", "she took too many pills", "he won't wake up", "she's not breathing",
    "overdose", "I need help now", "help me", "I'm struggling", "my brother is really struggling", "I relapsed", "nothing left to live for", "tired of living", "I feel hopeless", "988", "I am not safe", "this is an emergency",
  ]) assert.ok(inTrouble(q), q);
});

test("ordinary questions are left alone", () => {
  for (const q of ["", "books", "who is he", "what is bgd", "keep the walls", "build the doors", "the refuge", "breaking the cycle", "how do I write to him", "listen", "recovery", "faith", "medicine", "su", "Sunday school", "success", "society", "music", "what is the mark", "who made this", "kindness", "diet", "sudden", "submit"])
    assert.ok(!inTrouble(q), q);
});

test("the companion finds the obvious things first", () => {
  const first = (q: string) => lookUp(q)[0]?.id;
  assert.equal(first("books"), "q-books");
  assert.equal(first("who made this"), "q-who-made-this");
  assert.ok(["q-what-is-bgd", "bgd"].includes(first("bgd")!));
  assert.equal(first("refuge"), "his-refuge");
  assert.ok(lookUp("privacy keep about me").some((r) => r.id === "q-privacy"));
  assert.deepEqual(lookUp("zebra"), []);
  assert.deepEqual(lookUp("   "), []);
});

test("every record has its own id and leads somewhere allowed", () => {
  const ids = records().map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const r of records()) assert.match(r.url, r.his ? /^https:\/\/theentheosproject\.com\// : /^\//, r.id);
});

test("quotations stay short, and 988 stays in its plain words", () => {
  for (const q of questions.flatMap((g) => g.items)) if (q.quote) assert.ok(q.quote.words.split(/\s+/).length < 15, q.id);
  assert.equal(site.crisis.line, "In the US, call or text 988.");
  assert.match(helper.what, /only a concept of how a helper could meet people on this site/);
  assert.match(helper.what, /does not speak for The Entheos Project or its founder/);
});
