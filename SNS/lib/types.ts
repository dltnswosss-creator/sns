export type Theme = 'dark-tech' | 'warm-minimal' | 'mz-bold';

export type SlideType =
  | 'cover'
  | 'problem'
  | 'finding'
  | 'data'
  | 'surprise'
  | 'application'
  | 'summary'
  | 'cta';

export interface Slide {
  id: number;
  type: SlideType;
  headline?: string;
  title?: string;
  subtitle?: string;
  body?: string;
  stat?: string;
  statLabel?: string;
  items?: string[];
  emoji?: string;
  imageKeyword?: string; // Unsplash 검색용 영어 키워드
  imageUrl?: string;     // Unsplash에서 가져온 이미지 URL
}

export interface CardNewsContent {
  topic: string;
  mainImageKeyword?: string;
  slides: Slide[];
}
