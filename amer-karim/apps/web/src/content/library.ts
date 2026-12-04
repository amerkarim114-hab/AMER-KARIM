export type LibraryKind = 'book' | 'article' | 'research' | 'doc' | 'tutorial' | 'note' | 'reference';

export interface LibraryItem {
  slug: string;
  title: string;
  author: string;
  kind: LibraryKind;
  language: 'en' | 'ar';
  description: string;
  tags: string[];
  externalUrl?: string;
  pages?: number;
}

export const libraryItems: LibraryItem[] = [
  {
    slug: 'structure-of-scientific-revolutions',
    title: 'The Structure of Scientific Revolutions',
    author: 'Thomas Kuhn',
    kind: 'book',
    language: 'en',
    description: 'How paradigms shift, and why a field keeps working inside a model long after the anomalies appear.',
    tags: ['philosophy', 'science'],
    pages: 264,
  },
  {
    slug: 'mdi',
    title: 'مقدمة في التصميم الهندسي',
    author: 'ملاحظات شخصية',
    kind: 'note',
    language: 'ar',
    description: 'ملاحظات عن اختيار المواد، وعوامل الأمان، وقراءة الرسومات الهندسية.',
    tags: ['engineering', 'notes'],
  },
  {
    slug: 'sicp',
    title: 'Structure and Interpretation of Computer Programs',
    author: 'Abelson & Sussman',
    kind: 'book',
    language: 'en',
    description: 'Abstraction, recursion and the cost of a program, taught through Scheme.',
    tags: ['programming', 'fundamentals'],
    externalUrl: 'https://mitpress.mit.edu/sites/default/files/sicp/full-text/book/book.html',
    pages: 657,
  },
  {
    slug: 'clean-code-notes',
    title: 'Clean code — the parts that survived',
    author: 'Reading notes',
    kind: 'note',
    language: 'en',
    description: 'What still holds after years of practice: naming, small functions, and tests as documentation.',
    tags: ['programming', 'notes'],
  },
  {
    slug: 'attention-paper',
    title: 'Attention Is All You Need',
    author: 'Vaswani et al.',
    kind: 'research',
    language: 'en',
    description: 'The transformer architecture: self-attention, multi-head attention, and why position encoding matters.',
    tags: ['ai', 'architecture'],
    externalUrl: 'https://arxiv.org/abs/1706.03762',
  },
  {
    slug: 'arabic-typography',
    title: 'Arabic typography for interfaces',
    author: 'Collected references',
    kind: 'reference',
    language: 'en',
    description: 'Line height, letter spacing and numeral choices for Arabic UI, and why Latin rules break it.',
    tags: ['design', 'arabic'],
  },
  {
    slug: 'how-buildings-stand',
    title: 'How Buildings Stand Up',
    author: 'Reading notes',
    kind: 'note',
    language: 'en',
    description: 'Load paths from slab to foundation, in the order a structure actually carries them.',
    tags: ['engineering', 'structures'],
  },
  {
    slug: 'mdn-web-docs',
    title: 'MDN Web Docs',
    author: 'Mozilla',
    kind: 'reference',
    language: 'en',
    description: 'The reference I keep open: DOM, CSS layout, and the platform APIs.',
    tags: ['web', 'reference'],
    externalUrl: 'https://developer.mozilla.org',
  },
];

export const libraryKinds: LibraryKind[] = ['book', 'article', 'research', 'doc', 'tutorial', 'note', 'reference'];
