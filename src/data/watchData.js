// Watch page + homepage hero video data.
// - YouTube IDs marked TODO_ render as styled placeholder tiles.
// - Entries with hidden: true are not rendered at all - material that is
//   planned but not yet released. Flip the flag (and drop in the real ID)
//   when it launches; the layout re-flows automatically.
import { spotlights } from './spotlightsData';

// Homepage hero video block.
// mode: 'top'     -> above the fold inside the homepage hero (XPRIZE window)
// mode: 'section' -> demoted to a regular section further down the homepage
// Demotion is this one word - no rebuild needed.
export const homeHero = {
  mode: 'section',
  videoId: 'tsRIo5-9Jgw',
  heading: 'A Future Worth Living In', // section title in the demoted position
  title: 'A Future Worth Living In - the vision trailer for Mission: Aurelia',
  line: 'What if the future began at a kitchen table?',
  // Subline under the hero title, tied to the XPRIZE submission window.
  // Set to null to lift it out in one move when the window closes - the
  // title spacing closes up on its own, nothing else to touch.
  submissionLabel: null, // was '#FutureVisionXPRIZE Submission' during the window
};

// Section A - Trailers & Teasers (16:9, newest first)
export const trailers = [
  {
    id: 'xprize-trailer',
    year: 2026,
    title: 'Mission: Aurelia - A Future Worth Living In',
    videoId: 'tsRIo5-9Jgw',
    copy: 'Home, transformation, arrival - the three-act vision trailer created for the Future Vision XPRIZE.',
  },
  {
    id: 'still-here',
    year: 2026,
    title: 'Still Here',
    videoId: 'wtmyWZg0jp4',
    copy: 'Three catastrophes. One seat kept free. The action teaser for Mission: Aurelia.',
  },
];

// Section B - Ryu & Henry: everything the two dogs front, in series rows.
// Row 1 - Starlight Buffet (9:16 vertical tiles).
// Curated order: Julie decides the sequence - just reorder this array.
// The series is ongoing; unhide/append acts as they release.
export const starlightBuffet = [
  { id: 'sb-act-1', title: 'Starlight Buffet - Act 1', videoId: 'ZFoWDLeRn5s' },
  { id: 'sb-act-2', title: 'Starlight Buffet - Act 2', videoId: 'AjQoG56Dass' },
  { id: 'sb-act-3', title: 'Starlight Buffet - Act 3', videoId: 'TODO_STARLIGHT_ACT_3', hidden: true },
];

// Row 2 - Specials (16:9): one-off pieces such as seasonal shorts, newest
// first. Renders below the Starlight Buffet row; hidden while empty.
export const christmasSpecial = {
  id: 'christmas-2026',
  year: 2026,
  title: 'A Christmas Sausage',
  videoId: 'vxQ7rBljVVs',
  label: 'A Mission: Aurelia Christmas Special',
  copy: 'Christmas on Lysithea. Two dogs. One sausage.',
};

export const ryuHenrySpecials = [
  christmasSpecial,
  { id: 'halloween-2026', year: 2026, title: 'Happy Inky Halloween', videoId: 'v-6b5ATT6ng' },
];

// Section C - Character Spotlights archive (16:9 tiles).
// Straight from spotlightsData - single source of truth. New spotlights
// added there appear here automatically.
export const spotlightArchive = spotlights.map((s) => ({
  id: s.id,
  title: s.title,
  character: s.character,
  videoId: s.youtubeShortId,
  thumbnail: s.thumbnailUrl,
}));
