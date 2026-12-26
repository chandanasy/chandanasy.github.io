// The Books shelf. Order here is order on the shelf, left to right.
// Add a book by copying an entry; anything left empty is simply not shown.
//
//   id             unique slug
//   title, author
//   cover          image URL for the reading panel ('' → a cover is drawn from the spine)
//   height, width  spine size in px — vary them; paperbacks run shorter and thinner
//   lean           optional tilt in degrees (negative leans left onto its neighbour)
//   spine          how the spine looks — loosely after each edition's real cover:
//     color          spine colour
//     ink            lettering colour
//     accent         second colour, used by the 'split', 'label' and 'block' designs
//     finish         'paper' (matte paperback) | 'jacket' (dust jacket, soft sheen)
//                    | 'cloth' (woven) | 'leather'
//     design         'plain' | 'split' (accent band across the head) | 'label'
//                    (title on an accent panel) | 'block' (author on an accent block)
//                    | 'bands' (two fine rules in the ink colour)
//     type           'serif' | 'sans' | 'italic'
//     caps           true for an all-caps title
//
// Reading notes — all optional, all yours. Text fields accept Markdown.
//   readingStatus  'reading' adds a ribbon bookmark; otherwise leave ''
//   dateFinished   e.g. 'March 2025'
//   marginalia     your reflections (Markdown)
//   passages       favourite passages: [{ text: '…', page: 112 }] — page is optional
//   rereading      notes from a reread (Markdown)

const notes = {
  cover: '',
  readingStatus: '',
  dateFinished: '',
  marginalia: '',
  passages: [],
  rereading: '',
}

export const books = [
  {
    ...notes,
    id: 'normal-people',
    title: 'Normal People',
    author: 'Sally Rooney',
    height: 232,
    width: 34,
    cover: '/covers/normal-people.jpg',
    spine: { color: '#8fb3d9', ink: '#1d1d1b', accent: '#8dbb57', finish: 'paper', design: 'split', type: 'sans', caps: true },
  },
  {
    ...notes,
    id: 'leave-your-mess-at-home',
    title: 'Leave Your Mess at Home',
    author: 'Tolani Akinola',
    height: 246,
    width: 41,
    cover: '/covers/leave-your-mess-at-home.jpg',
    spine: { color: '#e0691f', ink: '#1f2554', finish: 'jacket', design: 'plain', type: 'sans', caps: true },
  },
  {
    ...notes,
    id: 'a-thousand-splendid-suns',
    title: 'A Thousand Splendid Suns',
    author: 'Khaled Hosseini',
    height: 258,
    width: 46,
    cover: '/covers/a-thousand-splendid-suns.jpg',
    spine: { color: '#4a3a2c', ink: '#f1e6d2', accent: '#7f9bb0', finish: 'jacket', design: 'split', type: 'serif', caps: true },
  },
  {
    ...notes,
    id: 'and-the-mountains-echoed',
    title: 'And the Mountains Echoed',
    author: 'Khaled Hosseini',
    height: 250,
    width: 43,
    cover: '/covers/and-the-mountains-echoed.jpg',
    spine: { color: '#1f3346', ink: '#f2e9d8', accent: '#b3363d', finish: 'jacket', design: 'plain', type: 'serif', caps: true },
  },
  {
    ...notes,
    id: 'the-wedding-people',
    title: 'The Wedding People',
    author: 'Alison Espach',
    height: 240,
    width: 39,
    lean: -3,
    cover: '/covers/the-wedding-people.jpg',
    spine: { color: '#f1d9c4', ink: '#2f56a3', finish: 'jacket', design: 'plain', type: 'italic' },
  },
  {
    ...notes,
    id: 'my-year-of-rest-and-relaxation',
    title: 'My Year of Rest and Relaxation',
    author: 'Ottessa Moshfegh',
    height: 228,
    width: 37,
    cover: '/covers/my-year-of-rest-and-relaxation.jpg',
    spine: { color: '#9c988a', ink: '#111111', accent: '#e2237f', finish: 'paper', design: 'label', type: 'sans', caps: true },
  },
  {
    ...notes,
    id: 'valley-of-the-dolls',
    title: 'Valley of the Dolls',
    author: 'Jacqueline Susann',
    height: 238,
    width: 44,
    cover: '/covers/valley-of-the-dolls.jpg',
    spine: { color: '#f29a9d', ink: '#141212', finish: 'paper', design: 'plain', type: 'serif' },
  },
  {
    ...notes,
    id: 'under-the-udala-trees',
    title: 'Under the Udala Trees',
    author: 'Chinelo Okparanta',
    height: 244,
    width: 40,
    cover: '/covers/under-the-udala-trees.jpg',
    spine: { color: '#3b2a5c', ink: '#f39a4c', finish: 'paper', design: 'plain', type: 'serif', caps: true },
  },
  {
    ...notes,
    id: 'tuesdays-with-morrie',
    title: 'Tuesdays with Morrie',
    author: 'Mitch Albom',
    height: 214,
    width: 27,
    cover: '/covers/tuesdays-with-morrie.jpg',
    spine: { color: '#efe7cc', ink: '#a3262d', finish: 'paper', design: 'plain', type: 'serif' },
  },
  {
    ...notes,
    id: 'a-little-life',
    title: 'A Little Life',
    author: 'Hanya Yanagihara',
    height: 254,
    width: 58,
    cover: '/covers/a-little-life.jpg',
    spine: { color: '#3b3c3f', ink: '#f1eee7', finish: 'paper', design: 'plain', type: 'serif', caps: true },
  },
  {
    ...notes,
    id: 'fruit-fly',
    title: 'Fruit Fly',
    author: 'Josh Silver',
    height: 236,
    width: 38,
    lean: -6,
    readingStatus: 'reading',
    cover: '/covers/fruit-fly.jpg',
    spine: { color: '#a3d82a', ink: '#1b1b1b', accent: '#f26b1d', finish: 'jacket', design: 'block', type: 'sans', caps: true },
  },
]
