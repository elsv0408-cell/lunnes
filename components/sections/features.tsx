import { FEATURES } from '@/constants/site';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import * as Icons from 'lucide-react';

export default function FeaturesSection() {
  // lucide-react 아이콘 맵
  const iconMap: Record<string, React.ReactNode> = {
    Zap: <Icons.Zap className="h-6 w-6" />,
    Shield: <Icons.Shield className="h-6 w-6" />,
    Palette: <Icons.Palette className="h-6 w-6" />,
    Moon: <Icons.Moon className="h-6 w-6" />,
    Smartphone: <Icons.Smartphone className="h-6 w-6" />,
    Rocket: <Icons.Rocket className="h-6 w-6" />,
  };

  return (
    <section id="features" className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* 섹션 헤더 */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            강력한 기능들
          </h2>
          <p className="text-lg text-muted-foreground">
            현대적인 웹 개발에 필요한 모든 것이 준비되어 있습니다.
          </p>
        </div>

        {/* 기능 카드 그리드 */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.id} className="border border-border hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mb-2 text-primary">
                  {iconMap[feature.icon] || <Icons.Zap className="h-6 w-6" />}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
