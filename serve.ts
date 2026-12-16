/**
 * Convenience launcher — same server as main.ts, kept so the familiar
 * `node serve.ts` command works. All logic lives in main.ts.
 */
import { createGameServer } from './main.ts';

const port = Number(process.env.PORT || 8080);
createGameServer().listen(port, () => {
  console.log(`Twice Upon a Time is hanging at http://localhost:${port}`);
});
