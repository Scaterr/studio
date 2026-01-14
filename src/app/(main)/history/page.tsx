import { HistoryList } from '@/components/history/history-list';

export default function HistoryPage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-8">
       <div>
        <h1 className="text-3xl font-headline">Scan History</h1>
        <p className="text-muted-foreground">
          Review your previously scanned food items and their safety recommendations.
        </p>
      </div>
      <HistoryList />
    </div>
  );
}
