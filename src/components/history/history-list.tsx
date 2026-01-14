'use client';

import { useAppContext } from '@/context/app-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const recommendationConfig = {
  Safe: {
    variant: 'default',
    className: 'bg-green-100 text-green-800 border-green-200',
  },
  Caution: {
    variant: 'default',
    className: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  Avoid: {
    variant: 'destructive',
    className: '',
  },
};

export function HistoryList() {
  const { scanHistory } = useAppContext();

  if (scanHistory.length === 0) {
    return (
      <div className="text-center py-16 border-2 border-dashed rounded-lg">
        <h3 className="text-xl font-semibold">No History Found</h3>
        <p className="text-muted-foreground">Your scanned items will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {scanHistory.map(item => {
        const config = recommendationConfig[item.recommendation];
        return (
          <Card key={item.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline text-xl">{item.foodName}</CardTitle>
                <CardDescription>
                  Scanned on {format(item.scannedAt, 'PPP')}
                </CardDescription>
              </div>
              <Badge
                variant={config.variant as any}
                className={cn('text-sm', config.className)}
              >
                {item.recommendation}
              </Badge>
            </CardHeader>
            {item.reasons.length > 0 && (
                <CardContent>
                    <p className="text-sm text-muted-foreground">{item.reasons.join(' ')}</p>
                </CardContent>
            )}
          </Card>
        );
      })}
    </div>
  );
}
