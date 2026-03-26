import { Activity } from '@/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface RecentActivityProps {
  activities: Activity[];
}

const activityTypeConfig: Record<Activity['type'], { label: string; variant: 'default' | 'secondary' | 'outline' | 'destructive' }> = {
  create: { label: '생성', variant: 'default' },
  update: { label: '수정', variant: 'secondary' },
  delete: { label: '삭제', variant: 'destructive' },
  view: { label: '조회', variant: 'outline' },
};

export function RecentActivity({ activities }: RecentActivityProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>최근 활동</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>작업</TableHead>
                <TableHead>설명</TableHead>
                <TableHead>사용자</TableHead>
                <TableHead>시간</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((activity) => (
                <TableRow key={activity.id}>
                  <TableCell>
                    <Badge variant={activityTypeConfig[activity.type].variant}>
                      {activityTypeConfig[activity.type].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{activity.title}</TableCell>
                  <TableCell>{activity.user || '—'}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(activity.timestamp)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
