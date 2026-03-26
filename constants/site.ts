import { NavItem, Feature, Stat } from '@/types';

// 사이트 메타데이터
export const SITE_NAME = 'Next.js 스타터킷';
export const SITE_DESCRIPTION = '모던 웹 개발을 위한 완성형 스타터킷';
export const SITE_URL = 'https://example.com';

// 네비게이션
export const NAV_ITEMS: NavItem[] = [
  {
    title: '홈',
    href: '/',
  },
  {
    title: '문서',
    href: '/docs',
  },
  {
    title: '예제',
    href: '/examples',
  },
  {
    title: '대시보드',
    href: '/dashboard',
  },
];

// 기능 카드
export const FEATURES: Feature[] = [
  {
    id: '1',
    icon: 'Zap',
    title: '초고속 성능',
    description: 'Next.js 16의 최신 기술로 구축된 초고속 웹 애플리케이션',
  },
  {
    id: '2',
    icon: 'Shield',
    title: '타입 안전성',
    description: 'TypeScript로 완벽히 타입된 안전한 코드 환경',
  },
  {
    id: '3',
    icon: 'Palette',
    title: '디자인 시스템',
    description: 'shadcn/ui와 Tailwind CSS로 구성된 완전한 컴포넌트 라이브러리',
  },
  {
    id: '4',
    icon: 'Moon',
    title: '다크모드',
    description: 'next-themes로 완벽한 다크/라이트 모드 지원',
  },
  {
    id: '5',
    icon: 'Smartphone',
    title: '반응형 디자인',
    description: '모든 디바이스에서 완벽하게 작동하는 반응형 UI',
  },
  {
    id: '6',
    icon: 'Rocket',
    title: 'DX 최적화',
    description: 'ESLint, TypeScript, 최신 라이브러리로 최적화된 개발 경험',
  },
];

// 랜딩 페이지 통계
export const STATS: Stat[] = [
  {
    id: '1',
    label: '초고속 로딩',
    value: '< 100ms',
    change: 'Lighthouse',
  },
  {
    id: '2',
    label: '완벽한 타입',
    value: '100%',
    change: 'TypeScript',
  },
  {
    id: '3',
    label: 'A11y 준수',
    value: '100%',
    change: 'WCAG 2.1',
  },
];

// 푸터 링크
export const FOOTER_LINKS = [
  {
    title: '제품',
    links: [
      { label: '기능', href: '#features' },
      { label: '가격', href: '/pricing' },
      { label: '보안', href: '/security' },
    ],
  },
  {
    title: '회사',
    links: [
      { label: '소개', href: '/about' },
      { label: '블로그', href: '/blog' },
      { label: '채용', href: '/careers' },
    ],
  },
  {
    title: '법률',
    links: [
      { label: '개인정보', href: '/privacy' },
      { label: '약관', href: '/terms' },
      { label: '쿠키', href: '/cookies' },
    ],
  },
];

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'Twitter', href: 'https://twitter.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
];
