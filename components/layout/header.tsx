'use client';

import { NAV_ITEMS, SITE_NAME } from '@/constants/site';
import { useMobile } from '@/hooks/use-mobile';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import MobileNav from './mobile-nav';
import { Zap } from 'lucide-react';

export default function Header() {
  const isMobile = useMobile();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Zap className="h-5 w-5" />
          <span>{SITE_NAME}</span>
        </Link>

        {/* 데스크톱 네비게이션 */}
        {!isMobile && (
          <nav className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        )}

        {/* 오른쪽 액션 */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {!isMobile && (
            <Button asChild>
              <Link href="/dashboard">시작하기</Link>
            </Button>
          )}
          {isMobile && <MobileNav />}
        </div>
      </div>
    </header>
  );
}
