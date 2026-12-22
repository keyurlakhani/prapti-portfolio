export type ProjectCategory = 'fashion' | 'marketing' | 'product' | 'forecasting';

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  description: string;
  credit?: string;
  cover: string;
  gallery: string[];
}

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  fashion: 'Fashion Design',
  marketing: 'Direct & Digital Marketing',
  product: 'Product Development',
  forecasting: 'Fashion Forecasting',
};

export const PROJECTS: Project[] = [
  {
    slug: 'metadrip',
    title: 'METADRIP A/W 2023',
    shortTitle: 'Metadrip',
    category: 'fashion',
    year: '2023',
    summary:
      'A collection about entering a meta-universe, where sensation, identity, and reality keep shifting.',
    description:
      'Metadrip explores the boundary between the real and the virtual, capturing the moment of entering a meta-universe where sensation, identity, and reality continuously shift. Through transformative forms, textures, and silhouettes, the collection uses the mirror as a portal between dimensions, creating garments that embody transition, discovery, and the thrill of the unknown.',
    credit: 'Published in ELLE India, August 2023',
    cover: 'assets/projects/metadrip/cover.jpg',
    gallery: [
      'assets/projects/metadrip/01.jpg',
      'assets/projects/metadrip/02.jpg',
      'assets/projects/metadrip/03.jpg',
      'assets/projects/metadrip/04.jpg',
      'assets/projects/metadrip/05.jpg',
      'assets/projects/metadrip/06.jpg',
      'assets/projects/metadrip/07.jpg',
      'assets/projects/metadrip/08.jpg',
      'assets/projects/metadrip/09.jpg',
      'assets/projects/metadrip/10.jpg',
    ],
  },
  {
    slug: 'dysmorphism',
    title: 'DYSMORPHISM SS 2024',
    shortTitle: 'Dysmorphism',
    category: 'fashion',
    year: '2024',
    summary:
      'Distortion as a language for identity, perception, and the tension between clarity and confusion.',
    description:
      'Explores how distortion shapes our perception of reality, identity, and truth, using fragmented silhouettes, exaggerated proportions, and contrasting textures to reflect the tension between clarity and confusion. Through innovative construction and visual storytelling, the collection transforms distortion into an empowering aesthetic language that celebrates individuality, confronts misinformation, and meditates on navigating an ever-changing world.',
    credit: 'Showcased at Dubai Fashion Week S/S 2024 & A/W 2024',
    cover: 'assets/projects/dysmorphism/cover.jpg',
    gallery: [
      'assets/projects/dysmorphism/01.jpg',
      'assets/projects/dysmorphism/02.jpg',
      'assets/projects/dysmorphism/03.jpg',
      'assets/projects/dysmorphism/04.jpg',
      'assets/projects/dysmorphism/05.jpg',
      'assets/projects/dysmorphism/06.jpg',
      'assets/projects/dysmorphism/07.jpg',
      'assets/projects/dysmorphism/08.jpg',
      'assets/projects/dysmorphism/09.jpg',
      'assets/projects/dysmorphism/10.jpg',
    ],
  },
  {
    slug: 'the-aftertaste',
    title: 'The Aftertaste A/W 2025 — Jokes Aside',
    shortTitle: 'The Aftertaste',
    category: 'fashion',
    year: '2025',
    summary:
      'A collection that lingers after the joke, holding humor, discomfort, and the residue of a look.',
    description:
      'The Aftertaste A/W 2025, Jokes Aside, continues Prapti Golakiya’s exploration of perception, identity, and imagined futures through fashion. The collection uses innovative forms and visual storytelling to translate cultural tension into garments that stay with the viewer after the first glance.',
    cover: 'assets/projects/the-aftertaste/cover.jpg',
    gallery: [
      'assets/projects/the-aftertaste/01.jpg',
      'assets/projects/the-aftertaste/02.jpg',
      'assets/projects/the-aftertaste/03.jpg',
      'assets/projects/the-aftertaste/04.jpg',
      'assets/projects/the-aftertaste/05.jpg',
      'assets/projects/the-aftertaste/06.jpg',
      'assets/projects/the-aftertaste/07.jpg',
      'assets/projects/the-aftertaste/08.jpg',
      'assets/projects/the-aftertaste/09.jpg',
      'assets/projects/the-aftertaste/10.jpg',
    ],
  },
  {
    slug: 'retrofuturism',
    title: 'Retrofuturism A/W 2025',
    shortTitle: 'Retrofuturism',
    category: 'fashion',
    year: '2025',
    summary:
      'Past visions of tomorrow, translated into fashion through nostalgia, science fiction, and silhouette.',
    description:
      'My projects Dysmorphism SS 2024, Metadrip SS 2023, and Retrofuturism AW 2025 explore the evolving relationship between perception, identity, and imagined futures through fashion. Each collection uses innovative forms and visual storytelling to translate complex cultural ideas into bold, expressive design.',
    cover: 'assets/projects/retrofuturism/cover.jpg',
    gallery: [
      'assets/projects/retrofuturism/01.jpg',
      'assets/projects/retrofuturism/02.jpg',
      'assets/projects/retrofuturism/03.jpg',
      'assets/projects/retrofuturism/04.jpg',
    ],
  },
  {
    slug: 'coach',
    title: 'Coach: Not Just a Bag — It’s You',
    shortTitle: 'Coach',
    category: 'marketing',
    year: '2026',
    summary:
      'How Coach connects with Gen Z and Millennials through personalization, storytelling, and digital engagement.',
    description:
      'This project explores how Coach connects with Gen Z and Millennials through personalization, storytelling, and digital engagement. Through campaign development and brand strategy, the project highlights how accessible luxury is being reshaped through identity and self-expression. It also examines direct and digital marketing in fashion, focusing on how brands use social media, email, and personalized content to connect with consumers, drive engagement, strengthen brand identity, and build customer loyalty.',
    cover: 'assets/projects/coach/cover.jpg',
    gallery: [
      'assets/projects/coach/01.jpg',
      'assets/projects/coach/02.jpg',
      'assets/projects/coach/03.jpg',
      'assets/projects/coach/04.jpg',
      'assets/projects/coach/05.jpg',
      'assets/projects/coach/06.jpg',
      'assets/projects/coach/07.jpg',
      'assets/projects/coach/08.jpg',
      'assets/projects/coach/09.jpg',
      'assets/projects/coach/10.jpg',
    ],
  },
  {
    slug: 'loro-piana',
    title: 'Loro Piana — Unchanged',
    shortTitle: 'Loro Piana',
    category: 'marketing',
    year: '2026',
    summary:
      'A digital campaign that uses restraint and contrast to keep the brand constant in a trend-driven landscape.',
    description:
      'A strategic digital marketing campaign for Loro Piana that leverages restraint and contrast to position the brand as a constant in a fast-paced, trend-driven luxury landscape. The approach prioritizes selective visibility, high-quality engagement, and experiential storytelling to attract high-value consumers while preserving exclusivity.',
    cover: 'assets/projects/loro-piana/cover.jpg',
    gallery: [
      'assets/projects/loro-piana/01.jpg',
      'assets/projects/loro-piana/02.jpg',
      'assets/projects/loro-piana/03.jpg',
      'assets/projects/loro-piana/04.jpg',
      'assets/projects/loro-piana/05.jpg',
      'assets/projects/loro-piana/06.jpg',
      'assets/projects/loro-piana/07.jpg',
      'assets/projects/loro-piana/08.jpg',
      'assets/projects/loro-piana/09.jpg',
      'assets/projects/loro-piana/10.jpg',
    ],
  },
  {
    slug: 'jacquemus',
    title: 'Jacquemus — Customer Journey Mapping',
    shortTitle: 'Jacquemus',
    category: 'marketing',
    year: '2026',
    summary:
      'Brand identity, design language, and the path a Jacquemus customer takes from first look to loyalty.',
    description:
      'This project explores the brand identity of Jacquemus through a focused analysis of its design language, marketing strategy, and consumer connection. It highlights how the brand blends minimalism with strong visual storytelling to create culturally relevant and emotionally engaging products. Through brand insights and a defined customer persona, the project demonstrates how Jacquemus positions itself as both aspirational and accessible within the modern fashion landscape.',
    cover: 'assets/projects/jacquemus/cover.jpg',
    gallery: [
      'assets/projects/jacquemus/01.jpg',
      'assets/projects/jacquemus/02.jpg',
      'assets/projects/jacquemus/03.jpg',
      'assets/projects/jacquemus/04.jpg',
      'assets/projects/jacquemus/05.jpg',
      'assets/projects/jacquemus/06.jpg',
      'assets/projects/jacquemus/07.jpg',
      'assets/projects/jacquemus/08.jpg',
      'assets/projects/jacquemus/09.jpg',
      'assets/projects/jacquemus/10.jpg',
    ],
  },
  {
    slug: 'hermes',
    title: 'Hermès — Direct & Digital Catalog Mail',
    shortTitle: 'Hermès',
    category: 'marketing',
    year: '2026',
    summary:
      'Physical mail and digital touchpoints combined into a more personal catalog experience.',
    description:
      'This project looks at how Hermès can use both direct and digital marketing to connect with its customers in a more personal way. It focuses on combining physical mail with digital elements to create a more engaging and seamless experience. The goal is to stay true to the brand’s identity while strengthening customer relationships and encouraging purchases.',
    cover: 'assets/projects/hermes/cover.jpg',
    gallery: [
      'assets/projects/hermes/01.jpg',
      'assets/projects/hermes/02.jpg',
      'assets/projects/hermes/03.jpg',
      'assets/projects/hermes/04.jpg',
      'assets/projects/hermes/05.jpg',
      'assets/projects/hermes/06.jpg',
      'assets/projects/hermes/07.jpg',
      'assets/projects/hermes/08.jpg',
    ],
  },
  {
    slug: 'chantee',
    title: 'L’Oréal Brainstorm — Chantée Perfume',
    shortTitle: 'Chantée',
    category: 'product',
    year: '2026',
    summary:
      'A fragrance ritual of self-expression, with sculptural packaging in spray and solid formats.',
    description:
      'This project presents Chantée, a fragrance concept designed as a ritual of self-expression and balance. Inspired by the Sanskrit word Shanti, meaning peace and harmony, the product blends sculptural packaging with both spray and solid perfume formats to create a personalized scent experience. The design combines sustainable materials, wellness inspiration, and modern fragrance technology to transform everyday scent into a meaningful sensory ritual. The wider product development study explores the fusion of fragrance, design, and user experience through natural textures and minimal aesthetics.',
    cover: 'assets/projects/chantee/cover.jpg',
    gallery: [
      'assets/projects/chantee/01.jpg',
      'assets/projects/chantee/02.jpg',
      'assets/projects/chantee/03.jpg',
      'assets/projects/chantee/04.jpg',
    ],
  },
  {
    slug: 'trend-report-fw-2025',
    title: 'Trend Report FW 2025',
    shortTitle: 'FW 2025',
    category: 'forecasting',
    year: '2025',
    summary:
      'How past visions of the future still shape contemporary design, nostalgia, and cultural reference.',
    description:
      'This fashion forecasting project explores how past visions of the future influence modern design, blending science fiction imagination with nostalgic aesthetics and cultural references. A cultural and artistic movement that explores how people in the past envisioned the future, often incorporating science fiction, technology, and design from that era. It blends futuristic visions with nostalgic aesthetic styles and cultural motifs, creating a mix of imagination and speculation.',
    cover: 'assets/projects/trend-report-fw-2025/cover.jpg',
    gallery: [
      'assets/projects/trend-report-fw-2025/01.jpg',
      'assets/projects/trend-report-fw-2025/02.jpg',
      'assets/projects/trend-report-fw-2025/03.jpg',
      'assets/projects/trend-report-fw-2025/04.jpg',
      'assets/projects/trend-report-fw-2025/05.jpg',
      'assets/projects/trend-report-fw-2025/06.jpg',
    ],
  },
  {
    slug: 'trend-forecast-fw-2026',
    title: 'Trend Forecast FW 2026',
    shortTitle: 'FW 2026',
    category: 'forecasting',
    year: '2026',
    summary:
      'A season balancing technology with emotion, tradition, romantic texture, and human connection.',
    description:
      'Fall/Winter 2026 reflects a cultural moment where society is balancing rapid technological advancement with a renewed appreciation for emotion, tradition, and human connection. As AI and digital innovation reshape everyday life, fashion responds by embracing romantic textures, sculptural forms, and historical references that express a desire for reflection, fragility, and deeper meaning.',
    cover: 'assets/projects/trend-forecast-fw-2026/cover.jpg',
    gallery: [
      'assets/projects/trend-forecast-fw-2026/01.jpg',
      'assets/projects/trend-forecast-fw-2026/02.jpg',
      'assets/projects/trend-forecast-fw-2026/03.jpg',
      'assets/projects/trend-forecast-fw-2026/04.jpg',
      'assets/projects/trend-forecast-fw-2026/05.jpg',
      'assets/projects/trend-forecast-fw-2026/06.jpg',
      'assets/projects/trend-forecast-fw-2026/07.jpg',
      'assets/projects/trend-forecast-fw-2026/08.jpg',
      'assets/projects/trend-forecast-fw-2026/09.jpg',
      'assets/projects/trend-forecast-fw-2026/10.jpg',
    ],
  },
];

export function projectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function projectsByCategory(category: ProjectCategory): Project[] {
  return PROJECTS.filter((project) => project.category === category);
}

export type AtelierRoom = 'fashion' | 'marketing';

export function roomForCategory(category: ProjectCategory): AtelierRoom {
  return category === 'marketing' || category === 'product' ? 'marketing' : 'fashion';
}

export function projectsByRoom(room: AtelierRoom): Project[] {
  return PROJECTS.filter((project) => roomForCategory(project.category) === room);
}
