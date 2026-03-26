// 네비게이션 아이템
export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
}

// 기능 카드
export interface Feature {
  id: string;
  icon: string; // lucide-react 아이콘명
  title: string;
  description: string;
}

// 통계 데이터
export interface Stat {
  id: string;
  label: string;
  value: string;
  change?: string; // "상승" 또는 "하락" 방향
}

// 대시보드 통계 카드
export interface DashboardStat {
  id: string;
  title: string;
  value: string;
  icon: string;
  trend?: number; // 증감 퍼센트
  trendLabel?: string;
}

// 최근 활동 항목
export interface Activity {
  id: string;
  type: 'create' | 'update' | 'delete' | 'view';
  title: string;
  description: string;
  timestamp: Date;
  user?: string;
}
