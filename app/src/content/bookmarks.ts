import type { BookmarkGroup } from './BookmarkGroup.js';

export const bookmarkGroups: BookmarkGroup[] = [
  {
    title: 'Guitar',
    description: 'Tabs from Ultimate Guitar and lessons on YouTube.',
    bookmarks: [
      { label: 'Star Spangled Banner (tab)', url: 'https://tabs.ultimate-guitar.com/tab/misc-traditional/the-star-spangled-banner-tabs-20104' },
      { label: 'Despicable (tab)', url: 'https://tabs.ultimate-guitar.com/tab/grandson/despicable-tabs-2480472' },
      { label: 'Enter Sandman (tab)', url: 'https://tabs.ultimate-guitar.com/tab/metallica/enter-sandman-tabs-8595' },
      { label: 'Paranoid (video)', url: 'https://www.youtube.com/watch?v=Ag5ptbIJ_3g' },
      { label: 'One Day (video)', url: 'https://www.youtube.com/watch?v=IBQ7vVJ43fY' },
      { label: 'Star Wars Cantina Band (tab)', url: 'https://tabs.ultimate-guitar.com/tab/john-williams/mos-eisley-cantina-band-tabs-2370043' },
      { label: 'Last Resort (video)', url: 'https://www.youtube.com/watch?v=esP1p-320mI' },
      { label: 'Scarlet Paintings (tab)', url: 'https://tabs.ultimate-guitar.com/tab/milky-chance/scarlet-paintings-tabs-2906783' },
      { label: "Don't Fear the Reaper (video)", url: 'https://www.youtube.com/watch?v=3I5iH9fpfjo' },
      { label: 'Paint It Black (tab)', url: 'https://tabs.ultimate-guitar.com/tab/the-rolling-stones/paint-it-black-tabs-1516452' },
    ],
  },
  {
    title: 'Python',
    description: 'Docs I reach for most.',
    bookmarks: [
      { label: 'Python documentation', url: 'https://docs.python.org/3/' },
      { label: 'pygame docs', url: 'https://www.pygame.org/docs/' },
      { label: 'Kivy', url: 'https://kivy.org/doc/stable/' },
    ],
  },
  {
    title: 'Colors',
    description: 'Color pickers and palette tools.',
    bookmarks: [
      { label: 'Paletton', url: 'https://paletton.com/' },
      { label: 'Adobe Color', url: 'https://color.adobe.com/create/color-wheel' },
      { label: 'Colors on the Web', url: 'http://www.colorsontheweb.com/Color-Tools/Color-Wizard' },
      { label: 'colr.org', url: 'http://www.colr.org/' },
    ],
  },
  {
    title: 'Web',
    description: 'HTML and CSS references.',
    bookmarks: [
      { label: 'Huge comment generator', url: 'https://codepen.io/sakri/pen/Iklgx' },
      { label: 'Bootstrap', url: 'https://getbootstrap.com/' },
      { label: 'W3Schools', url: 'https://www.w3schools.com/' },
    ],
  },
];
