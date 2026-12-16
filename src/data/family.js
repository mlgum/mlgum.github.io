// The family story, read from the vendored kit (static/glyphsmith/family.json) so the
// copy (chapter titles, opening lines) is a one-line change in one place.
import FAMILY_RAW from '../../static/glyphsmith/family.json';
import { MIRROR } from './site-domain';

export const FAMILY = [...FAMILY_RAW].sort((a, b) => a.chapter - b.chapter);
export const SITE_KEY = 'uber';
export const CHAPTER = FAMILY.find(e => e.site === SITE_KEY);
export const IS_MIRROR = MIRROR;

const i = FAMILY.indexOf(CHAPTER);
export const PREV = i > 0 ? FAMILY[i - 1] : null;
export const NEXT = i < FAMILY.length - 1 ? FAMILY[i + 1] : FAMILY[0];

// the academic oxide is a paper colour; on night it uses its lighter twin
export const onNight = e => e.accentOnNight || e.accent;

const WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
export const chapterWord = n => WORDS[n] || String(n);
