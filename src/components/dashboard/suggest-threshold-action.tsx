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
import { suggestThresholds } from '@/ai/flows/suggest-thresholds';
import { useToast } from '@/hooks/use-toast';

interface SuggestThresholdActionProps {
  sensorType: string;
  historicalData: number[];
}

interface Suggestion {
  suggestedThreshold: number;
  reasoning: string;
}

export function SuggestThresholdAction({
  sensorType,
  historicalData,
}: SuggestThresholdActionProps) {
  const [isPending, startTransition] = useTransition();
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleSuggest = () => {
    startTransition(async () => {
      try {
        const result = await suggestThresholds({
          sensorType,
          historicalData,
        });
        setSuggestion(result);
      } catch (error) {
        console.error('Failed to suggest threshold:', error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not get AI suggestion. Please try again.',
        });
        setOpen(false);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" onClick={handleSuggest}>
          <Sparkles className="mr-2 h-3 w-3" />
          Suggest
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>AI Threshold Suggestion for {sensorType}</DialogTitle>
          <DialogDescription>
            Based on historical data, here is a suggested threshold.
          </DialogDescription>
        </DialogHeader>
        {isPending ? (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          suggestion && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">Suggested Threshold</h3>
                <p className="text-2xl font-bold text-primary">{suggestion.suggestedThreshold}</p>
              </div>
              <div>
                <h3 className="font-semibold">Reasoning</h3>
                <p className="text-sm text-muted-foreground">{suggestion.reasoning}</p>
              </div>
            </div>
          )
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
