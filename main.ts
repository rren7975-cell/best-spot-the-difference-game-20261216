/**
 * Twice Upon a Time — a spot-the-difference gallery.
 *
 * Eight illustrated scenes (a lighthouse harbor, a Kyoto lantern street,
 * an alpine cabin, a desert observatory, a Venice canal, a forest market,
 * an orbital garden and a Paris café), each drawn twice from the same
 * procedural SVG code. The second printing quietly lies in eight places:
 * a colour swapped, an object missing or added, something moved, resized,
 * re-patterned, flipped, or a sign repainted. Click either picture to ring
 * a difference; markers appear on both. Includes combo scoring, limited
 * misses, quadrant hints, flicker-compare, a magnifier lens, three
 * difficulties, medals, achievements, a date-seeded daily scene,
 * synthesised WebAudio sound, keyboard play and localStorage progress.
 *
 * This entrypoint has zero dependencies. Run it and it serves the game:
 *
 *     node main.ts            # http://localhost:8080
 *     PORT=3000 node main.ts  # custom port
 *
 * The whole game is the single self-contained file game/index.html
 * (inline CSS/JS, no external assets), so it also works opened directly
 * from disk or dropped onto any static host.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const gameFile = join(here, 'game', 'index.html');
const port = Number(process.env.PORT || 8080);

export async function loadGameHtml() {
  return readFile(gameFile, 'utf8');
}

export function createGameServer() {
  return createServer(async (req, res) => {
    const url = new URL(req.url || '/', 'http://localhost');
    if (url.pathname === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, game: 'Twice Upon a Time' }));
      return;
    }
    if (url.pathname === '/' || url.pathname === '/index.html' || url.pathname === '/game' || url.pathname === '/game/') {
      try {
        const html = await loadGameHtml();
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-cache',
          'Content-Length': Buffer.byteLength(html),
        });
        res.end(req.method === 'HEAD' ? undefined : html);
      } catch {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('game/index.html not found');
      }
      return;
    }
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  });
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  createGameServer().listen(port, () => {
    console.log(`Twice Upon a Time is hanging at http://localhost:${port}`);
  });
}
