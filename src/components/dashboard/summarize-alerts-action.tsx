'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Sparkles, Loader2 } from 'lucide-react';
import { summarizeAlerts } from '@/ai/flows/summarize-alerts';
import type { Alert } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export function SummarizeAlertsAction({ alerts }: { alerts: Alert[] }) {
  const [isPending, startTransition] = useTransition();
  const [summary, setSummary] = useState('');
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleSummarize = () => {
    startTransition(async () => {
      try {
        const alertLog = alerts
          .map(
            (a) =>
              `[${new Date(a.timestamp).toISOString()}] Location: ${a.locationName}, Message: ${a.message} (Sensor: ${a.sensorType}, Value: ${a.value})`
          )
          .join('\n');
        
        const result = await summarizeAlerts({ alertLog });
        setSummary(result.summary);
      } catch (error) {
        console.error('Failed to summarize alerts:', error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not get AI summary. Please try again.',
        });
        setOpen(false);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" onClick={handleSummarize}>
          <Sparkles className="mr-2 h-4 w-4" />
          AI Summary
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>AI-Powered Alert Summary</DialogTitle>
          <DialogDescription>
            Here is a summary of recent alert patterns and potential causes.
          </DialogDescription>
        </DialogHeader>
        {isPending ? (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="prose prose-sm max-w-none rounded-md border bg-muted/50 p-4 text-sm">
            <p>{summary}</p>
          </div>
        )}
        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
