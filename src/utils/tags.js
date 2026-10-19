import { MOD_ALLOWED_TAGS } from '../data/modConfig';

const TAG_MARKERS = [
  [
    'textedit',
    ['text', 'texts', 'translation', 'translations', 'localization', 'localizations', 'dialogue', 'dialogues', 'subtitle', 'subtitles'],
  ],
  [
    'gameplay',
    ['gameplay', 'fight', 'fights', 'difficulty', 'difficulties', 'multiplayer', 'cyop', 'afom', 'tower', 'towers', 'level', 'levels', 'extension', 'extensions', 'full game', 'lap', 'laps', 'moveset', 'movesets', 'move set', 'game file', 'editor', 'editors', 'rework', 'reworks', 'rank', 'ranks', 'change', 'changes', 'edit', 'edits'],
  ],
  [
    'customization',
    ['skin', 'skins', 'reskin', 'reskins', 'sprite', 'sprites', 'character', 'characters', 'animatronic', 'animatronics', 'guard', 'guards', 'office', 'offices', 'clothes', 'palette', 'palettes', 'music', 'sound', 'sounds', 'audio', 'settings', 'effects', 'ui', 'taunt', 'taunts', 'titlecard', 'titlecards'],
  ],
];

const squash = (words) => words.join('');

export function normalizeTag(value) {
  const words = String(value ?? '').toLowerCase().match(/[a-z0-9]+/g) || [];
  const supported = MOD_ALLOWED_TAGS.find(
    (tag) => squash(tag.toLowerCase().match(/[a-z0-9]+/g)) === squash(words)
  );
  if (supported) return supported;
  const text = words.join(' ');
  const match = TAG_MARKERS.find(([, markers]) =>
    markers.some((marker) =>
      marker.includes(' ') ? text.includes(marker) : words.includes(marker)
    )
  );
  return match ? match[0] : 'other';
}

export function normalizeTags(values) {
  const list = Array.isArray(values) ? values : [values];
  return [
    ...new Set(
      list
        .filter((tag) => typeof tag === 'string' && tag.trim())
        .map(normalizeTag)
    ),
  ];
}
