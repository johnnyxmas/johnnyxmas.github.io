// Saves the Sessionize profile to src/lib/sessionize.json, which is what gets
// prerendered. Runs first in the "deploy" script, so the client and SSR
// bundles are built from the same data and hydration matches.
//
// An unreachable API is a warning, not a failure: the last saved copy is
// committed, and an unrelated change should still be publishable.

import { writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SESSIONIZE_API, isUsable } from '../src/lib/sessionize.js';

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../src/lib/sessionize.json');

try {
  const response = await fetch(SESSIONIZE_API, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  if (!isUsable(data)) throw new Error('response has no bio or no sessions');

  // Only the fields the page uses, so the file's diff is the content's diff.
  const saved = {
    speaker: { tagline: data.speaker.tagline, bio: data.speaker.bio },
    sessions: data.sessions.map(({ id, title, description }) => ({ id, title, description }))
  };
  writeFileSync(out, JSON.stringify(saved, null, 2) + '\n');
  console.log(`sessionize.json written with ${saved.sessions.length} sessions`);
} catch (error) {
  if (!existsSync(out)) {
    console.error(`sessionize: ${error.message}, and there is no saved copy to fall back on.`);
    process.exit(1);
  }
  console.warn(`sessionize: WARNING — ${error.message}. Building with the last saved copy.`);
}
