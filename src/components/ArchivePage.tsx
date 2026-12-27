import { useState, type CSSProperties } from 'react';
import { Button } from './Button';
import airportCardImage from '../assets/projects/cyberculture-airports-card.png';
import highlightCovidSound from '../assets/homepage/project-highlight-covid.png';
import highlightNoiseInflation from '../assets/homepage/highlight-noise-inflation.png';

interface ArchivePageProps {
  type: 'all' | 'feature' | 'studio';
  onOpenProject: (id: string) => void;
}

type PinCategory = 'INSPIRATIONS' | 'STYLE' | 'INFLUENCES';

interface PinnedItem {
  id: string;
  category: PinCategory;
  title: string;
  image: string;
  left: string;
  top: string;
  width: number;
  tilt: number;
  pinTone: 'blue' | 'ink';
  projectId?: string;
}

interface ArticleEntry {
  id: string;
  date: string;
  tag: string;
  readTime: string;
  title: string;
  summary: string;
  image: string;
  body: string[];
}

const PINNED_ITEMS: PinnedItem[] = [
  {
    id: 'pin-01',
    category: 'INSPIRATIONS',
    title: 'Data as Listening',
    image: highlightCovidSound,
    left: '2%',
    top: '26px',
    width: 176,
    tilt: -4,
    pinTone: 'blue',
    projectId: 'covid-sound',
  },
  {
    id: 'pin-02',
    category: 'STYLE',
    title: 'Monospace Grids',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80',
    left: '18%',
    top: '162px',
    width: 162,
    tilt: 3.2,
    pinTone: 'ink',
  },
  {
    id: 'pin-03',
    category: 'INFLUENCES',
    title: 'Transit Architecture',
    image: airportCardImage,
    left: '34%',
    top: '20px',
    width: 180,
    tilt: -2.4,
    pinTone: 'ink',
    projectId: 'airport-cyberculture',
  },
  {
    id: 'pin-04',
    category: 'STYLE',
    title: 'Signal Distortion',
    image: highlightNoiseInflation,
    left: '51%',
    top: '148px',
    width: 168,
    tilt: 4.1,
    pinTone: 'blue',
    projectId: 'noise-cluster',
  },
  {
    id: 'pin-05',
    category: 'INSPIRATIONS',
    title: 'Generative Surfaces',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&q=80',
    left: '67%',
    top: '30px',
    width: 166,
    tilt: -3.5,
    pinTone: 'ink',
  },
  {
    id: 'pin-06',
    category: 'INFLUENCES',
    title: 'Nocturnal Cities',
    image: 'https://images.unsplash.com/photo-1514565131-5a3d84509f8e?w=800&q=80',
    left: '81%',
    top: '168px',
    width: 160,
    tilt: 2.3,
    pinTone: 'blue',
  },
];

const ARTICLES: ArticleEntry[] = [
  {
    id: 'future-of-interaction',
    date: '24.05.2024',
    tag: 'ESSAY',
    readTime: '5 MIN',
    title: 'The Future of Interaction',
    summary:
      'How generative systems are changing the way we perceive software metaphors and living interfaces.',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80',
    body: [
      'Software has long borrowed from static stationery — folders, pages, and fixed buttons. As generative models enter everyday tools, interfaces are shifting from rigid control panels into responsive collaborators.',
      'The most interesting design space lies between predictability and surprise: keeping structural honesty and legible affordances while letting content, sound, and layout adapt in real time.',
    ],
  },
  {
    id: 'brutalism-in-ui',
    date: '12.03.2024',
    tag: 'STUDY',
    readTime: '4 MIN',
    title: 'Brutalism in UI',
    summary:
      'A study on high-contrast, grid-aligned interface systems built for clarity over ornament.',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80',
    body: [
      'Brutalist web interfaces strip away decorative blurs and drop shadows in favor of explicit structure: exposed borders, crisp typography, and visible state.',
      'When paired with thoughtful pacing and generous whitespace, stark systems feel calm and intentional rather than harsh — turning the interface itself into a readable diagram.',
    ],
  },
  {
    id: 'listening-to-transit',
    date: '18.01.2024',
    tag: 'NOTE',
    readTime: '3 MIN',
    title: 'Listening to Transit Spaces',
    summary:
      'Field notes on airport acoustics, PA chimes, and designing ambient media for waiting.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    body: [
      'Terminals are dense sonic ecosystems where announcements, rolling luggage, and architectural reverb blend into a continuous drone.',
      'Treating these spaces as compositions opens up gentler ways to guide attention without adding visual noise to already overloaded screens.',
    ],
  },
  {
    id: 'notation-as-interface',
    date: '02.11.2023',
    tag: 'ESSAY',
    readTime: '6 MIN',
    title: 'Notation as Interface',
    summary:
      'Borrowing cues from graphic musical scores to design more expressive interactive timelines.',
    image: 'https://images.unsplash.com/photo-1511379934375-5072dc137fd0?w=800&q=80',
    body: [
      'Experimental composers spent decades inventing notations for time, texture, and improvisation. Many of those symbols map directly onto modern interactive tools.',
      'By thinking like score-makers rather than form-builders, designers can create spatial cues that feel intuitive to both perform and inspect.',
    ],
  },
  {
    id: 'systems-before-screens',
    date: '14.08.2023',
    tag: 'LOG',
    readTime: '4 MIN',
    title: 'Systems Before Screens',
    summary:
      'Why mapping underlying behaviors and constraints matters before opening a visual layout tool.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    body: [
      'Complex enterprise workflows rarely fail because of color choices; they fail when mental models disagree with how the underlying system behaves.',
      'Prototyping rules, states, and transitions early surfaces friction while it is still inexpensive to change.',
    ],
  },
  {
    id: 'small-tools-living-archives',
    date: '29.04.2023',
    tag: 'NOTE',
    readTime: '3 MIN',
    title: 'Small Tools & Living Archives',
    summary:
      'Collecting unfinished sketches, references, and fragments inside a personal operating system.',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba3770bf71?w=800&q=80',
    body: [
      'Portfolios often hide the messy middle — the half-formed sketches, type specimens, and field photos that quietly shape finished projects.',
      'A living archive keeps those references close at hand so ideas can cross-pollinate across design, sound, and code.',
    ],
  },
];

const FILTERS: Array<'ALL' | PinCategory> = [
  'ALL',
  'INSPIRATIONS',
  'STYLE',
  'INFLUENCES',
];

export function ArchivePage({ type, onOpenProject }: ArchivePageProps) {
  const [filter, setFilter] = useState<'ALL' | PinCategory>('ALL');
  const [activeArticle, setActiveArticle] = useState<ArticleEntry | null>(null);

  const filteredPins =
    filter === 'ALL'
      ? PINNED_ITEMS
      : PINNED_ITEMS.filter((item) => item.category === filter);

  const heading =
    type === 'all'
      ? 'ARCHIVE'
      : type === 'feature'
        ? 'FEATURED_ARCHIVE'
        : 'STUDIO_ARCHIVE';

  return (
    <div className="archive-page">
      <header className="archive-page__header">
        <div>
          <h1 className="archive-page__title">{heading}</h1>
          <p className="archive-page__subtitle">
            Pinned visual references, influences, style notes &amp; writing.
          </p>
        </div>
        <div className="filter-chips" role="group" aria-label="Filter pinned board">
          {FILTERS.map((cat) => (
            <Button
              compact
              key={cat}
              variant={filter === cat ? 'blue' : 'default'}
              className="filter-chip"
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </header>

      <section className="archive-board-section" aria-label="Pinned inspirations board">
        <div className="archive-section-bar">
          <span className="archive-section-bar__title">01 / PINNED BOARD</span>
          <span className="archive-section-bar__meta">
            {String(filteredPins.length).padStart(2, '0')} PINS
          </span>
        </div>

        <div className="archive-pinboard">
          <div className="archive-pinboard__canvas">
            {filteredPins.map((pin) => {
              const style = {
                '--pin-left': pin.left,
                '--pin-top': pin.top,
                '--pin-width': `${pin.width}px`,
                '--pin-tilt': `${pin.tilt}deg`,
              } as CSSProperties;

              const content = (
                <>
                  <span
                    className={`archive-pin__tack archive-pin__tack--${pin.pinTone}`}
                    aria-hidden="true"
                  />
                  <div className="archive-pin__media">
                    <img src={pin.image} alt={pin.title} loading="lazy" />
                  </div>
                  <div className="archive-pin__body">
                    <span className="archive-pin__category">{pin.category}</span>
                    <h2 className="archive-pin__title">{pin.title}</h2>
                  </div>
                </>
              );

              if (pin.projectId) {
                return (
                  <button
                    key={pin.id}
                    type="button"
                    className="archive-pin archive-pin--interactive"
                    style={style}
                    onClick={() => onOpenProject(pin.projectId!)}
                    aria-label={`${pin.title} (${pin.category}) — open case`}
                  >
                    {content}
                  </button>
                );
              }

              return (
                <article key={pin.id} className="archive-pin" style={style}>
                  {content}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="archive-articles-section" aria-label="Blogs and articles">
        <div className="archive-section-bar">
          <span className="archive-section-bar__title">02 / BLOGS &amp; ARTICLES</span>
          <span className="archive-section-bar__meta">
            {String(ARTICLES.length).padStart(2, '0')} ENTRIES
          </span>
        </div>

        <div className="archive-articles-grid">
          {ARTICLES.map((post) => {
            const isSelected = activeArticle?.id === post.id;
            return (
              <article
                key={post.id}
                className={`archive-article-card${isSelected ? ' archive-article-card--active' : ''}`}
              >
                <div className="archive-article-card__media">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>
                <div className="archive-article-card__content">
                  <div className="archive-article-card__meta">
                    <span>{post.date}</span>
                    <span className="archive-article-card__tag">
                      {post.tag} · {post.readTime}
                    </span>
                  </div>
                  <h3 className="archive-article-card__title">{post.title}</h3>
                  <p className="archive-article-card__summary">{post.summary}</p>
                  <div className="archive-article-card__footer">
                    <Button
                      compact
                      showArrow
                      variant={isSelected ? 'blue' : 'default'}
                      onClick={() =>
                        setActiveArticle(isSelected ? null : post)
                      }
                    >
                      {isSelected ? 'CLOSE' : 'READ'}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {activeArticle && (
          <article className="archive-reader" aria-live="polite">
            <header className="archive-reader__header">
              <div>
                <div className="archive-reader__meta">
                  <span>{activeArticle.date}</span>
                  <span>
                    {activeArticle.tag} · {activeArticle.readTime} READ
                  </span>
                </div>
                <h4 className="archive-reader__title">{activeArticle.title}</h4>
              </div>
              <Button compact onClick={() => setActiveArticle(null)}>
                CLOSE
              </Button>
            </header>
            <div className="archive-reader__media">
              <img src={activeArticle.image} alt={activeArticle.title} />
            </div>
            <div className="archive-reader__body">
              {activeArticle.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        )}
      </section>
    </div>
  );
}
