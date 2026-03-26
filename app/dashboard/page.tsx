import { StatsCard } from "@/components/dashboard/stats-card";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { Activity, DashboardStat } from "@/types";

export const metadata = {
  title: "대시보드",
};

// 샘플 데이터
const dashboardStats: DashboardStat[] = [
  {
    id: "1",
    title: "총 사용자",
    value: "1,234",
    icon: "Users",
    trend: 12,
    trendLabel: "지난 달 대비",
  },
  {
    id: "2",
    title: "총 매출",
    value: "$12,345",
    icon: "DollarSign",
    trend: 8,
    trendLabel: "지난 달 대비",
  },
  {
    id: "3",
    title: "활동",
    value: "542",
    icon: "Activity",
    trend: -3,
    trendLabel: "지난 주 대비",
  },
];

const recentActivities: Activity[] = [
  {
    id: "1",
    type: "create",
    title: "새 프로젝트 생성",
    description: "웹 스타터킷 프로젝트 생성됨",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    user: "홍길동",
  },
  {
    id: "2",
    type: "update",
    title: "프로필 수정",
    description: "사용자 정보 업데이트됨",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    user: "김철수",
  },
  {
    id: "3",
    type: "view",
    title: "보고서 조회",
    description: "분기별 보고서 조회됨",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    user: "이영희",
  },
  {
    id: "4",
    type: "delete",
    title: "임시 파일 삭제",
    description: "오래된 임시 파일 삭제됨",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    user: "박영수",
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen px-4 py-8 md:py-12">
      <div className="mx-auto max-w-7xl">
        {/* 페이지 헤더 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">대시보드</h1>
          <p className="mt-2 text-muted-foreground">
            핵심 메트릭 및 최근 활동을 한눈에 확인하세요.
          </p>
        </div>

        {/* 통계 카드 그리드 */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {dashboardStats.map((stat) => (
            <StatsCard key={stat.id} stat={stat} />
          ))}
        </div>

        {/* 최근 활동 */}
        <RecentActivity activities={recentActivities} />
      </div>
    </div>
  );
}
