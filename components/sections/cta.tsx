import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function CtaSection() {
  return (
    <section className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-2xl rounded-lg border border-primary/20 bg-gradient-to-r from-primary/10 to-blue-600/10 px-8 py-16 text-center">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          지금 시작해보세요
        </h2>
        <p className="mb-8 text-lg text-muted-foreground">
          몇 분 안에 완성형 웹 애플리케이션을 구축할 수 있습니다.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <Link href="/dashboard">대시보드 둘러보기</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
              GitHub에서 보기
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
