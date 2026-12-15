// The speaker bio and talk catalogue, sourced from Sessionize so they are
// edited in one place. Used twice: `npm run sync` saves the response to
// sessionize.json (prerendered into the page, so crawlers see it and there is
// something to show if the API is down), and Speaking.svelte fetches it again
// in the visitor's browser so edits appear without a rebuild.
//
// Everything here returns plain strings. The API's text is never treated as
// HTML.

export const SESSIONIZE_API = 'https://sessionize.com/api/speaker/json/ht0gq1yred';

// Sessionize has no short topic labels, so they are kept here by session id.
// A session without an entry just shows none.
const TAGS = {
  166780: ['SIEM', 'detection engineering', 'security operations'],
  200147: ['security governance', 'risk', 'CISO'],
  189075: ['OT security', 'ICS', 'SCADA'],
  182323: ['phishing', 'security awareness', 'social engineering'],
  171585: ['keynote', 'Q&A', 'adversarial mindset'],
  166782: ['business travel', 'lifestyle'],
  166781: ['post-quantum', 'cryptography', 'security architecture'],
  166779: ['career development', 'individual contributor'],
  166778: ['security governance', 'risk', 'CISO'],
  143756: ['privacy', 'security awareness'],
  143755: ['supply chain', 'incident response', 'malware'],
  143754: ['community', 'meetups', 'career development']
};

// The text fields carry loose Markdown (## headings, * bullets, *emphasis*).
// One line becomes one block, with the markers removed.
function toBlocks(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const kind = /^#+\s/.test(line) ? 'heading' : /^[*-]\s/.test(line) ? 'bullet' : 'text';
      return {
        kind,
        text: line.replace(/^(#+|[*-])\s+/, '').replace(/\*+([^*]+)\*+/g, '$1')
      };
    });
}

// A single-paragraph version for the clamped on-page list. Skips any leading
// subtitle (a short line with no closing punctuation) to open on real copy.
function toSummary(blocks) {
  const start = blocks.findIndex((b) => b.kind === 'text' && (b.text.length > 110 || /[.!?:”"]$/.test(b.text)));
  return blocks
    .slice(Math.max(start, 0))
    .map((b) => b.text)
    .join(' ');
}

// False for anything that would blank the page, so a bad response can never
// replace good content.
export function isUsable(data) {
  return (
    typeof data?.speaker?.bio === 'string' &&
    data.speaker.bio.trim() !== '' &&
    Array.isArray(data.sessions) &&
    data.sessions.length > 0 &&
    data.sessions.every((s) => s.id && typeof s.title === 'string' && typeof s.description === 'string')
  );
}

export function toProfile({ speaker, sessions }) {
  return {
    // The "find out more at johnnyxmas.net" sign-off is for readers on
    // Sessionize; here it would point at the page it is on.
    bio: toBlocks(speaker.bio)
      .map((b) => b.text)
      .filter((line) => !/^find out more at johnnyxmas\.net/i.test(line)),
    tagline: (speaker.tagline ?? '').trim().replace(/^["“]|["”]$/g, ''),
    talks: sessions.map((s) => {
      const blocks = toBlocks(s.description);
      return { title: s.title.trim(), blocks, summary: toSummary(blocks), tags: TAGS[s.id] ?? [] };
    })
  };
}
