import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Code2, Palette, Zap } from "lucide-react";

export const metadata = {
  title: "문서",
};

export default function DocsPage() {
  const docs = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "빠른 시작",
      description: "몇 분 안에 프로젝트를 시작하는 방법",
      sections: [
        "설치 방법",
        "프로젝트 구조",
        "환경 설정",
        "첫 번째 페이지 만들기",
      ],
    },
    {
      icon: <Code2 className="h-6 w-6" />,
      title: "개발 가이드",
      description: "컴포넌트 사용법 및 베스트 프랙티스",
      sections: [
        "컴포넌트 구조",
        "상태 관리",
        "API 통신",
        "폼 유효성 검사",
      ],
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "스타일링",
      description: "Tailwind CSS와 shadcn/ui로 스타일링하기",
      sections: [
        "Tailwind CSS 기초",
        "shadcn/ui 사용법",
        "다크모드 지원",
        "커스텀 테마",
      ],
    },
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "배포",
      description: "프로덕션에 배포하기",
      sections: [
        "Vercel 배포",
        "환경 변수",
        "성능 최적화",
        "모니터링",
      ],
    },
  ];

  return (
    <div className="min-h-screen px-4 py-12 md:py-16">
      <div className="mx-auto max-w-4xl">
        {/* 헤더 */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">문서</h1>
          <p className="text-lg text-muted-foreground">
            스타터킷을 최대한 활용하기 위한 완벽한 가이드
          </p>
        </div>

        {/* 문서 카드 그리드 */}
        <div className="grid gap-6 md:grid-cols-2">
          {docs.map((doc, idx) => (
            <Card key={idx} className="hover:border-primary/50 transition-colors cursor-pointer">
              <CardHeader>
                <div className="mb-2 text-primary">{doc.icon}</div>
                <CardTitle className="text-xl">{doc.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-muted-foreground">{doc.description}</p>
                <div className="space-y-2">
                  <p className="text-sm font-semibold">주요 항목:</p>
                  <ul className="space-y-1">
                    {doc.sections.map((section, sidx) => (
                      <li key={sidx} className="text-sm text-muted-foreground">
                        • {section}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 추가 정보 */}
        <div className="mt-12 rounded-lg border border-border bg-muted/50 p-6">
          <h2 className="mb-4 text-xl font-bold">자주 묻는 질문</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold">Q: 다른 UI 라이브러리를 사용할 수 있나요?</h3>
              <p className="mt-2 text-muted-foreground">
                네, shadcn/ui는 완전히 커스터마이징 가능하며 다른 라이브러리와 함께 사용할 수 있습니다.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Q: 데이터베이스 연결은 어떻게 하나요?</h3>
              <p className="mt-2 text-muted-foreground">
                Prisma, Supabase, Firebase 등 원하는 데이터베이스를 자유롭게 선택할 수 있습니다.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Q: 인증 기능을 추가하려면?</h3>
              <p className="mt-2 text-muted-foreground">
                NextAuth.js, Clerk, Auth0 등을 쉽게 통합할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
