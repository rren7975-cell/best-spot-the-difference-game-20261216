/**
 * Data-integrity tests for Twice Upon a Time.
 * Parses the scene metadata embedded in game/index.html (pure JSON between
 * the DATA markers) and checks the invariants the game relies on, plus a
 * few structural guarantees of the single-file build. No dependencies:
 *     node tests/test.mjs
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, '..', 'game', 'index.html'), 'utf8');

let passed = 0;
function check(name, fn) {
  fn();
  passed++;
  console.log('ok -', name);
}

/* --- extract scene metadata --- */
const m = html.match(/\/\*DATA_START\*\/([\s\S]*?)\/\*DATA_END\*\//);
assert.ok(m, 'DATA markers present');
const SCENE_META = JSON.parse(m[1].replace(/^\s*const SCENE_META =/, '').replace(/;\s*$/, ''));

const VALID_TYPES = new Set(['color', 'missing', 'extra', 'moved', 'size', 'text', 'pattern', 'flipped']);

check('exactly 8 scenes', () => assert.equal(SCENE_META.length, 8));

check('scene ids are unique', () => {
  assert.equal(new Set(SCENE_META.map(s => s.id)).size, SCENE_META.length);
});

check('every scene has 7-9 differences (8 by design)', () => {
  for (const s of SCENE_META) {
    assert.ok(s.diffs.length >= 7 && s.diffs.length <= 9, `${s.id}: ${s.diffs.length}`);
  }
});

check('64 differences in total', () => {
  assert.equal(SCENE_META.reduce((n, s) => n + s.diffs.length, 0), 64);
});

check('difference ids are globally unique', () => {
  const ids = SCENE_META.flatMap(s => s.diffs.map(d => d.id));
  assert.equal(new Set(ids).size, ids.length);
});

check('all coordinates sit inside the 800x600 plate with margin', () => {
  for (const s of SCENE_META) for (const d of s.diffs) {
    assert.ok(d.x >= 40 && d.x <= 760, `${d.id} x=${d.x}`);
    assert.ok(d.y >= 40 && d.y <= 560, `${d.id} y=${d.y}`);
  }
});

check('hit radii are generous but sane (40-80)', () => {
  for (const s of SCENE_META) for (const d of s.diffs) {
    assert.ok(d.r >= 40 && d.r <= 80, `${d.id} r=${d.r}`);
  }
});

check('every difference type is one of the eight kinds', () => {
  for (const s of SCENE_META) for (const d of s.diffs) {
    assert.ok(VALID_TYPES.has(d.type), `${d.id}: ${d.type}`);
  }
});

check('each scene uses at least 6 different kinds of lie', () => {
  for (const s of SCENE_META) {
    assert.ok(new Set(s.diffs.map(d => d.type)).size >= 6, s.id);
  }
});

check('all eight kinds appear somewhere in the gallery', () => {
  const used = new Set(SCENE_META.flatMap(s => s.diffs.map(d => d.type)));
  for (const t of VALID_TYPES) assert.ok(used.has(t), `missing type ${t}`);
});

check('no two differences in a scene overlap (centres > 70px apart)', () => {
  for (const s of SCENE_META) {
    for (let i = 0; i < s.diffs.length; i++) for (let j = i + 1; j < s.diffs.length; j++) {
      const a = s.diffs[i], b = s.diffs[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      assert.ok(dist > 70, `${s.id}: ${a.id} vs ${b.id} only ${dist.toFixed(0)}px apart`);
    }
  }
});

check('every difference has a human-readable label', () => {
  for (const s of SCENE_META) for (const d of s.diffs) {
    assert.ok(typeof d.label === 'string' && d.label.length >= 12, d.id);
  }
});

check('par times are ordered gold < silver < bronze', () => {
  for (const s of SCENE_META) {
    assert.equal(s.par.length, 3);
    assert.ok(s.par[0] < s.par[1] && s.par[1] < s.par[2], s.id);
  }
});

check('a painter function exists for every scene id', () => {
  for (const s of SCENE_META) {
    assert.ok(html.includes(`${s.id}:scene`), `painter for ${s.id}`);
  }
});

check('single file: no external scripts, stylesheets or images', () => {
  assert.ok(!/<script[^>]+src=/i.test(html), 'external script');
  assert.ok(!/<link[^>]+stylesheet/i.test(html), 'external stylesheet');
  assert.ok(!/<img[^>]+src=["']https?:/i.test(html), 'external image');
  assert.ok(!/url\(["']?https?:/i.test(html), 'external CSS asset');
});

check('core features are wired up', () => {
  for (const needle of ['useHint', 'setFlicker', 'moveLens', 'dailyIndex',
                        'ACHIEVEMENTS', 'localStorage', 'AudioContext',
                        'prefers-reduced-motion', 'pointerdown', 'keydown']) {
    assert.ok(html.includes(needle), `missing ${needle}`);
  }
});

check('first screen is playable: scene starts on boot, no blocking overlay', () => {
  assert.ok(html.includes('startScene(0)'));
  assert.ok(!/class="overlay open"/.test(html), 'an overlay starts open');
});

check('main.ts entrypoint serves the game file', () => {
  const main = readFileSync(join(here, '..', 'main.ts'), 'utf8');
  assert.ok(main.includes("join(here, 'game', 'index.html')"));
  assert.ok(main.includes('createServer'));
});

check('win medal uses its own pop keyframes (not the marker translate)', () => {
  assert.ok(html.includes('@keyframes medalpop'));
  assert.ok(/\.win-medal\{[^}]*animation:medalpop/.test(html));
});

console.log(`\nAll ${passed} tests passed.`);
