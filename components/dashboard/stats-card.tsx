import { DashboardStat } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import * as Icons from 'lucide-react';

interface StatsCardProps {
  stat: DashboardStat;
}

export function StatsCard({ stat }: StatsCardProps) {
  const iconMap: Record<string, React.ReactNode> = {
    TrendingUp: <Icons.TrendingUp className="h-5 w-5" />,
    Users: <Icons.Users className="h-5 w-5" />,
    Activity: <Icons.Activity className="h-5 w-5" />,
    DollarSign: <Icons.DollarSign className="h-5 w-5" />,
  };

  const isTrendingUp = (stat.trend ?? 0) >= 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
        <div className="text-muted-foreground">
          {iconMap[stat.icon] || <Icons.Zap className="h-5 w-5" />}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{stat.value}</div>
        {stat.trend !== undefined && (
          <div className="mt-2">
            <Badge
              variant={isTrendingUp ? 'default' : 'destructive'}
              className="text-xs"
            >
              {isTrendingUp ? '+' : ''}{stat.trend}% {stat.trendLabel || '지난 달 대비'}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
