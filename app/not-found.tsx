import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertCircle } from "lucide-react";

export const metadata = {
  title: "페이지를 찾을 수 없습니다",
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="text-center">
        <AlertCircle className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
        <h1 className="mb-2 text-4xl font-bold">404</h1>
        <h2 className="mb-4 text-2xl font-semibold">페이지를 찾을 수 없습니다</h2>
        <p className="mb-8 text-lg text-muted-foreground">
          요청하신 페이지가 더 이상 존재하지 않습니다.
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild>
            <Link href="/">홈으로 돌아가기</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard">대시보드로 가기</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
