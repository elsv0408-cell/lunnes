import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Zap, ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center px-4 py-20 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        {/* 배지 */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
          <Zap className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">모던 웹 개발의 새로운 표준</span>
        </div>

        {/* 제목 */}
        <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
          빠르고 강력한{' '}
          <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            웹 개발
          </span>
          을 시작하세요
        </h1>

        {/* 설명 */}
        <p className="mb-8 text-lg text-muted-foreground md:text-xl">
          Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui로 구성된
          <br />
          즉시 사용 가능한 완성형 스타터킷입니다.
        </p>

        {/* CTA 버튼 */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <Link href="/dashboard" className="gap-2">
              시작하기
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#features">자세히 보기</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
