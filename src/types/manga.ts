// Manga Theme Configuration
export interface MangaTheme {
  // Primary colors
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;

  // Background
  backgroundColor: string;
  backgroundImage?: string;
  backgroundElements?: BackgroundElement[];

  // Custom cursor
  cursor?: {
    default: string;
    pointer: string;
  };

  // Gradients
  gradient?: string;

  // Text colors
  textColor: string;
  mutedColor: string;
}

export interface BackgroundElement {
  url: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  size: string;
  opacity: number;
  animation?: 'float' | 'pulse' | 'rotate' | 'none';
}

export interface Chapter {
  id: string;
  name: string;
  slug: string;
  updatedAt: string;
  views?: number;
}

export interface MangaDetail {
  id: string;
  title: string;
  slug: string;
  alternativeTitles?: string[];
  posterUrl: string;
  bannerUrl?: string;
  description: string;
  author: string;
  artist?: string;
  status: 'ongoing' | 'completed' | 'hiatus';
  releaseYear?: number;
  rating: number;
  views: number;
  follows: number;
  genres: string[];
  tags: string[];
  chapters: Chapter[];
  theme?: MangaTheme;
}

// Predefined themes for specific mangas
export const mangaThemes: Record<string, MangaTheme> = {
  'doraemon': {
    primaryColor: '#0095DA',
    secondaryColor: '#FFD700',
    accentColor: '#FF6B6B',
    backgroundColor: '#E8F4FD',
    backgroundElements: [
      {
        url: '/images/themes/doraemon/dokodemo-door.png',
        position: 'top-right',
        size: '150px',
        opacity: 0.15,
        animation: 'float'
      },
      {
        url: '/images/themes/doraemon/take-copter.png',
        position: 'top-left',
        size: '80px',
        opacity: 0.2,
        animation: 'rotate'
      },
      {
        url: '/images/themes/doraemon/anywhere-door.png',
        position: 'bottom-left',
        size: '120px',
        opacity: 0.1,
        animation: 'pulse'
      }
    ],
    cursor: {
      default: '/cursors/doraemon-default.cur',
      pointer: '/cursors/doraemon-pointer.cur'
    },
    gradient: 'linear-gradient(135deg, #0095DA 0%, #00B4DB 50%, #0083B0 100%)',
    textColor: '#1a365d',
    mutedColor: '#4a5568'
  },
  'naruto': {
    primaryColor: '#FF6B00',
    secondaryColor: '#000000',
    accentColor: '#FFD700',
    backgroundColor: '#FFF5EB',
    backgroundElements: [
      {
        url: '/images/themes/naruto/konoha-leaf.png',
        position: 'top-right',
        size: '100px',
        opacity: 0.15,
        animation: 'float'
      },
      {
        url: '/images/themes/naruto/kunai.png',
        position: 'bottom-left',
        size: '80px',
        opacity: 0.1,
        animation: 'none'
      },
      {
        url: '/images/themes/naruto/scroll.png',
        position: 'bottom-right',
        size: '120px',
        opacity: 0.1,
        animation: 'none'
      }
    ],
    cursor: {
      default: '/cursors/naruto-kunai.cur',
      pointer: '/cursors/naruto-shuriken.cur'
    },
    gradient: 'linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #FFA500 100%)',
    textColor: '#2D3748',
    mutedColor: '#718096'
  },
  'one-piece': {
    primaryColor: '#D63031',
    secondaryColor: '#FDCB6E',
    accentColor: '#0984E3',
    backgroundColor: '#FEF3E7',
    backgroundElements: [
      {
        url: '/images/themes/one-piece/straw-hat.png',
        position: 'top-right',
        size: '120px',
        opacity: 0.15,
        animation: 'float'
      },
      {
        url: '/images/themes/one-piece/jolly-roger.png',
        position: 'bottom-left',
        size: '100px',
        opacity: 0.1,
        animation: 'none'
      },
      {
        url: '/images/themes/one-piece/anchor.png',
        position: 'bottom-right',
        size: '80px',
        opacity: 0.1,
        animation: 'pulse'
      }
    ],
    cursor: {
      default: '/cursors/one-piece-default.cur',
      pointer: '/cursors/one-piece-pointer.cur'
    },
    gradient: 'linear-gradient(135deg, #D63031 0%, #E17055 50%, #FDCB6E 100%)',
    textColor: '#2D3748',
    mutedColor: '#718096'
  },
  'dragon-ball': {
    primaryColor: '#FF9500',
    secondaryColor: '#FF5722',
    accentColor: '#4CAF50',
    backgroundColor: '#FFF8E1',
    backgroundElements: [
      {
        url: '/images/themes/dragon-ball/dragon-ball-4star.png',
        position: 'top-right',
        size: '100px',
        opacity: 0.2,
        animation: 'pulse'
      },
      {
        url: '/images/themes/dragon-ball/nimbus-cloud.png',
        position: 'bottom-left',
        size: '150px',
        opacity: 0.15,
        animation: 'float'
      }
    ],
    cursor: {
      default: '/cursors/dragon-ball-default.cur',
      pointer: '/cursors/dragon-ball-pointer.cur'
    },
    gradient: 'linear-gradient(135deg, #FF9500 0%, #FF5722 100%)',
    textColor: '#2D3748',
    mutedColor: '#718096'
  },
  'default': {
    primaryColor: '#596FB7',
    secondaryColor: '#7C4DFF',
    accentColor: '#FF6B6B',
    backgroundColor: 'var(--background)',
    gradient: 'linear-gradient(135deg, #596FB7 0%, #7C4DFF 100%)',
    textColor: 'var(--text-main)',
    mutedColor: 'var(--text-muted)'
  }
};

// Helper function to get theme for a manga
export function getMangaTheme(slug: string): MangaTheme {
  return mangaThemes[slug] || mangaThemes['default'];
}
