import { FOOTER_LINKS, SOCIAL_LINKS, SITE_NAME } from '@/constants/site';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* 링크 그리드 */}
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="font-bold">{SITE_NAME}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              모던 웹 개발을 위한 완성형 스타터킷
            </p>
          </div>
          {FOOTER_LINKS.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold">{section.title}</h4>
              <ul className="mt-2 space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        {/* 저작권 및 소셜 */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {SITE_NAME}. 모든 권리 보유.
          </p>
          <div className="flex gap-4">
            {SOCIAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
