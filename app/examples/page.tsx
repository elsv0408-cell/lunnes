import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "예제",
};

export default function ExamplesPage() {
  const examples = [
    {
      id: 1,
      title: "폼 컴포넌트",
      description: "react-hook-form과 Zod를 사용한 입력 폼 예제",
      tags: ["Form", "Validation", "React Hook Form"],
      code: `import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  email: z.string().email("유효한 이메일을 입력하세요"),
  password: z.string().min(8),
});

export default function LoginForm() {
  const { register, handleSubmit, formState: { errors } } =
    useForm({ resolver: zodResolver(schema) });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email")} />
      {errors.email && <span>{errors.email.message}</span>}
    </form>
  );
}`,
    },
    {
      id: 2,
      title: "토스트 알림",
      description: "Sonner를 사용한 사용자 피드백",
      tags: ["Notification", "Sonner", "UX"],
      code: `import { toast } from "sonner";

export default function NotificationExample() {
  return (
    <div className="space-y-2">
      <button onClick={() => toast.success("성공!")}>
        성공 알림
      </button>
      <button onClick={() => toast.error("오류 발생!")}>
        오류 알림
      </button>
      <button onClick={() => toast.loading("로딩 중...")}>
        로딩 알림
      </button>
    </div>
  );
}`,
    },
    {
      id: 3,
      title: "데이터 테이블",
      description: "shadcn/ui Table로 데이터 표시하기",
      tags: ["Table", "Data Display", "Pagination"],
      code: `import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function DataTable() {
  const data = [
    { id: 1, name: "홍길동", email: "hong@example.com" },
    { id: 2, name: "김철수", email: "kim@example.com" },
  ];

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>이름</TableHead>
          <TableHead>이메일</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.email}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}`,
    },
    {
      id: 4,
      title: "다크모드 토글",
      description: "next-themes를 사용한 테마 전환",
      tags: ["Dark Mode", "Theme", "Accessibility"],
      code: `'use client';

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggleExample() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
    </Button>
  );
}`,
    },
    {
      id: 5,
      title: "API 호출",
      description: "React Query로 서버 데이터 관리하기",
      tags: ["API", "React Query", "Data Fetching"],
      code: `import { useQuery } from "@tanstack/react-query";

export default function UserList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await fetch("/api/users");
      return res.json();
    },
  });

  if (isLoading) return <div>로딩 중...</div>;
  if (error) return <div>오류: {error.message}</div>;

  return (
    <ul>
      {data?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}`,
    },
    {
      id: 6,
      title: "모달 다이얼로그",
      description: "shadcn Dialog로 모달 구현하기",
      tags: ["Dialog", "Modal", "Interaction"],
      code: `import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ModalExample() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>다이얼로그 열기</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>제목</DialogTitle>
        </DialogHeader>
        <p>다이얼로그 내용</p>
      </DialogContent>
    </Dialog>
  );
}`,
    },
  ];

  return (
    <div className="min-h-screen px-4 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        {/* 헤더 */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">예제</h1>
          <p className="text-lg text-muted-foreground">
            실제 사용 가능한 코드 스니펫과 구현 예제들
          </p>
        </div>

        {/* 예제 그리드 */}
        <div className="grid gap-6 md:grid-cols-2">
          {examples.map((example) => (
            <Card key={example.id} className="flex flex-col overflow-hidden hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-lg">{example.title}</CardTitle>
                <CardDescription>{example.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                {/* 태그 */}
                <div className="mb-4 flex flex-wrap gap-2">
                  {example.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* 코드 미리보기 */}
                <div className="mb-4 max-h-32 overflow-hidden rounded-md bg-muted p-3">
                  <code className="text-xs font-mono text-muted-foreground line-clamp-6">
                    {example.code}
                  </code>
                </div>

                {/* 링크 */}
                <Button variant="outline" size="sm" className="w-full">
                  코드 보기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 팁 섹션 */}
        <div className="mt-16 rounded-lg border border-border bg-muted/50 p-8">
          <h2 className="mb-6 text-2xl font-bold">💡 개발 팁</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-semibold mb-2">성능 최적화</h3>
              <p className="text-sm text-muted-foreground">
                React의 <code className="bg-background px-1 py-0.5 rounded">useMemo</code>와 <code className="bg-background px-1 py-0.5 rounded">useCallback</code>으로 불필요한 렌더링을 방지하세요.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">타입 안정성</h3>
              <p className="text-sm text-muted-foreground">
                TypeScript의 제네릭을 활용하여 타입 안전성을 극대화하세요.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">상태 관리</h3>
              <p className="text-sm text-muted-foreground">
                React Query로 서버 상태를 효율적으로 관리하고 캐싱하세요.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">접근성</h3>
              <p className="text-sm text-muted-foreground">
                semantic HTML과 ARIA 속성으로 접근성 있는 UI를 만드세요.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
